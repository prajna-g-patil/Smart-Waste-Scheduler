const express = require('express');
const router = express.Router();
const Device = require('../models/Device');

// Register or upsert a device
router.post('/register', async (req, res) => {
  try {
    const { deviceId, model, owner } = req.body;
    const d = await Device.findOneAndUpdate({ deviceId }, { deviceId, model, owner, lastSeen: new Date() }, { upsert: true, new: true });
    res.json(d);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
