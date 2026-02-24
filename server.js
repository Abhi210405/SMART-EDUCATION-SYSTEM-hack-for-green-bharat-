const express = require('express');
const path = require('path');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files (Smarteducation.html is in project root)
app.use(express.static(path.join(__dirname)));

// API: list courses
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await db.all('SELECT id, name, code, instructor FROM courses ORDER BY id');
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// API: post contact/message
app.post('/api/messages', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const created_at = new Date().toISOString();
    await db.run('INSERT INTO messages (name, email, message, created_at) VALUES (?,?,?,?)', [name, email, message, created_at]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// API: register new user
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password, fullname, usertype } = req.body;
    if (!username || !email || !password || !fullname || !usertype) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const created_at = new Date().toISOString();
    await db.run('INSERT INTO users (username,email,password,fullname,usertype,created_at) VALUES (?,?,?,?,?,?)', 
      [username, email, password, fullname, usertype, created_at]);
    res.json({ success: true, message: 'Registration successful!' });
  } catch (err) {
    console.error(err);
    if (err.message && err.message.includes('UNIQUE')) {
      res.status(409).json({ error: 'Username or email already exists' });
    } else {
      res.status(500).json({ error: 'Registration failed' });
    }
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SmartEducation backend running on http://localhost:${PORT}`);
});
