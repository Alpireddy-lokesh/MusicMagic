const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple in-memory storage for demo
const users = new Map();
let userIdCounter = 1;

// Routes
app.use('/api/search', require('./routes/search'));
app.use('/api/trending', require('./routes/trending'));

// Simple auth routes without database
app.post('/api/auth/signup', (req, res) => {
  try {
    const { username, email, password } = req.body;
    const userId = userIdCounter++;
    const user = {
      _id: userId,
      username,
      email,
      createdAt: new Date(),
      favorites: []
    };
    users.set(userId, user);
    
    res.status(201).json({
      message: 'User created successfully',
      token: 'demo-token-' + userId,
      user
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error during registration' });
  }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    const user = Array.from(users.values()).find(u => u.email === email);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    res.json({
      message: 'Login successful',
      token: 'demo-token-' + user._id,
      user
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Using in-memory storage for demo purposes');
});

module.exports = app;
