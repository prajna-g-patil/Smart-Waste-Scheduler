const mqtt = require('mqtt');
const Bin = require('../models/Bin');

let client;

function start(brokerUrl = 'mqtt://broker.hivemq.com', topicPrefix = 'wastegenie/devices') {
  if (!brokerUrl) brokerUrl = 'mqtt://broker.hivemq.com';
  client = mqtt.connect(brokerUrl);

  client.on('connect', () => {
    console.log('Connected to MQTT broker', brokerUrl);
    client.subscribe(`${topicPrefix}/#`, err => {
      if (err) console.error('MQTT subscribe error', err);
    });
  });

  client.on('message', async (topic, payload) => {
    try {
      const msg = JSON.parse(payload.toString());
      const deviceId = msg.deviceId || topic.split('/').pop();
      const fillLevel = msg.fillLevel ?? (msg.fill_level ?? 0);
      const lat = msg.coords?.lat ?? (msg.latitude || null);
      const lon = msg.coords?.lon ?? (msg.longitude || null);
      const doc = {
        deviceId,
        fillLevel,
        lastSeen: new Date(),
        metadata: msg.metadata || {}
      };
      if (lat !== null && lon !== null) doc.location = { type: 'Point', coordinates: [lon, lat] };
      await Bin.findOneAndUpdate({ deviceId }, doc, { upsert: true, new: true, setDefaultsOnInsert: true });
      console.log('Updated bin', deviceId, fillLevel);
    } catch (err) {
      console.error('Error handling mqtt message', err);
    }
  });

  client.on('error', err => console.error('MQTT error', err));
}

module.exports = { start };
