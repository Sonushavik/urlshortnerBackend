const express = require('express');
const router = express.Router();
const Url = require('../models/Url');
const generateId = require('../utils/shortid');
const { BASE_URL } = process.env;

// POST /api/shorten
router.post('/shorten', async (req, res) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'Missing longUrl' });

    let existing = await Url.findOne({ longUrl });
    if (existing) {
      return res.json({
        shortCode: existing.shortCode,
        shortUrl: `${BASE_URL}/${existing.shortCode}`,
        clicks: existing.clicks
      });
    }

    const shortCode = generateId();
    const newUrl = new Url({ longUrl, shortCode });
    await newUrl.save();

    res.json({ shortCode, shortUrl: `${BASE_URL}/${shortCode}`, clicks: newUrl.clicks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/list', async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 }).lean();
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/:code
router.delete('/:code', async (req, res) => {
  try {
    const result = await Url.findOneAndDelete({ shortCode: req.params.code });
    if (!result) return res.status(404).json({ error: 'URL not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
