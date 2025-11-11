const express = require('express');
const router = express.Router();
const Bin = require('../models/Bin');

// list bins
router.get('/', async (req, res) => {
  try {
    const bins = await Bin.find().limit(500);
    res.json(bins);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// single bin
router.get('/:id', async (req, res) => {
  try {
    const bin = await Bin.findById(req.params.id);
    if (!bin) return res.status(404).json({ error: 'Not found' });
    res.json(bin);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
