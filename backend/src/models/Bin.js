const mongoose = require('mongoose');

const BinSchema = new mongoose.Schema({
  deviceId: { type: String, index: true },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number] // [lng, lat]
  },
  fillLevel: { type: Number, default: 0 }, // 0-100 %
  lastSeen: { type: Date, default: Date.now },
  status: { type: String, enum: ['ok','full','error'], default: 'ok' },
  metadata: { type: mongoose.Schema.Types.Mixed }
});
BinSchema.index({ location: '2dsphere' });

module.exports = require('mongoose').model('Bin', BinSchema);
