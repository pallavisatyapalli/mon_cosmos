/*const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve index.html on root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// Add your API routes here below...
// app.use('/messages', require('./routes/messages')); // Example

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});/*



const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

const db = require('./db'); // assuming db.js exports mysql connection

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve index.html on root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// ✅ API: Get all fan messages
app.get('/api/messages', (req, res) => {
  db.query('SELECT * FROM messages ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('❌ Error fetching messages:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// ✅ API: Submit a new message
app.post('/api/messages', (req, res) => {
  const { nickname, message } = req.body;
  if (!nickname || !message) {
    return res.status(400).json({ error: 'Nickname and message required' });
  }

  db.query(
    'INSERT INTO messages (nickname, message) VALUES (?, ?)',
    [nickname, message],
    (err, result) => {
      if (err) {
        console.error('❌ Error inserting message:', err.message);
        return res.status(500).json({ error: 'Database error' });
      }
      res.json({ success: true, id: result.insertId });
    }
  );
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});*/

/*const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

const db = require('./db'); // assuming db.js exports mysql connection

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve index.html on root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// ✅ API: Get all fan messages
app.get('/api/messages', (req, res) => {
  db.query('SELECT * FROM messages ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('❌ Error fetching messages:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// ✅ API: Submit a new message
app.post('/api/messages', (req, res) => {
  const { nickname, message } = req.body;
  if (!nickname || !message) {
    return res.status(400).json({ error: 'Nickname and message required' });
  }

  db.query(
    'INSERT INTO messages (nickname, message) VALUES (?, ?)',
    [nickname, message],
    (err, result) => {
      if (err) {
        console.error('❌ Error inserting message:', err.message);
        return res.status(500).json({ error: 'Database error' });
      }
      res.json({ success: true, id: result.insertId });
    }
  );
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});*/


const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

const db = require('./db'); // assuming db.js exports mysql connection

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve index.html on root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// ✅ API: Get all fan messages
app.get('/api/messages', (req, res) => {
  db.query('SELECT * FROM messages ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('❌ Error fetching messages:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// ✅ API: Submit a new message (Enhanced with Logging)
app.post('/api/messages', (req, res) => {
  const { nickname, message } = req.body;

  // Log the data received from frontend
  console.log('📩 New message submission:', { nickname, message });

  // Validate input
  if (!nickname || !message) {
    console.warn('⚠️ Missing nickname or message');
    return res.status(400).json({ error: 'Nickname and message required' });
  }

  // Insert into MySQL
  const sql = 'INSERT INTO messages (nickname, message) VALUES (?, ?)';
  db.query(sql, [nickname, message], (err, result) => {
    if (err) {
      console.error('❌ Error inserting message into DB:', err);
      return res.status(500).json({ error: 'Database error', details: err.message });
    }

    // Log success and return response
    console.log('✅ Message inserted with ID:', result.insertId);
    res.json({ success: true, id: result.insertId });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


