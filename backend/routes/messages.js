const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all messages
router.get('/', (req, res) => {
  db.query('SELECT nickname, message, created_at FROM messages ORDER BY created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Post a new message
router.post('/', (req, res) => {
  const { nickname, message } = req.body;
  if (!nickname || !message) {
    return res.status(400).json({ error: 'Nickname and message are required' });
  }

  db.query('INSERT INTO messages (nickname, message) VALUES (?, ?)', [nickname, message], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
});

module.exports = router;
