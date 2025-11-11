const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema({
  deviceId: { type: String, unique: true, required: true },
  model: String,
  owner: String,
  lastSeen: Date
});

module.exports = require('mongoose').model('Device', DeviceSchema);
