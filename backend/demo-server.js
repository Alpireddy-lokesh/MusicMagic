const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Simple demo authentication
  if (email && password) {
    res.json({
      message: 'Login successful',
      token: 'demo-token-123',
      user: {
        _id: 1,
        username: 'DemoUser',
        email: email,
        createdAt: new Date(),
        favorites: []
      }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/auth/signup', (req, res) => {
  const { username, email, password } = req.body;
  
  if (username && email && password) {
    res.status(201).json({
      message: 'User created successfully',
      token: 'demo-token-123',
      user: {
        _id: 1,
        username: username,
        email: email,
        createdAt: new Date(),
        favorites: []
      }
    });
  } else {
    res.status(400).json({ error: 'All fields required' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
