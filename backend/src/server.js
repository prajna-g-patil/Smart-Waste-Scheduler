require('dotenv').config();
const app = require('./app');
const http = require('http');
const { connectDB } = require('./config/db');
const mqttService = require('./services/mqttService');
const scheduler = require('./services/scheduler');

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  const server = http.createServer(app);
  server.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });

  // start mqtt listener (for IoT messages)
  mqttService.start(process.env.MQTT_BROKER_URL, process.env.MQTT_TOPIC_PREFIX);
  scheduler.startScheduler();
}).catch(err => {
  console.error('Failed to connect to DB', err);
  process.exit(1);
});
