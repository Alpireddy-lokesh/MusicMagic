const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// In-memory user storage (temporary)
let users = [];
const JWT_SECRET = 'your-secret-key-here';

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = {
      id: users.length + 1,
      username,
      email,
      password: hashedPassword,
      memberSince: new Date().toISOString()
    };
    
    users.push(user);
    
    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        memberSince: user.memberSince
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        memberSince: user.memberSince
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify token endpoint
app.get('/api/auth/verify', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    
    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        memberSince: user.memberSince
      }
    });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Enhanced Deezer API integration with Indian music focus
app.get('/api/trending/tracks', async (req, res) => {
  try {
    const limit = req.query.limit || 20;
    const region = req.query.region || 'global';
    
    const fetch = (await import('node-fetch')).default;
    let tracks = [];
    
    if (region === 'indian' || region === 'india') {
      // Get Indian/Bollywood trending tracks
      try {
        // Search for popular Indian artists and recent Bollywood songs
        const indianQueries = [
          'Arijit Singh', 'A.R. Rahman', 'Shreya Ghoshal', 'Rahat Fateh Ali Khan',
          'Bollywood 2024', 'Hindi songs', 'Punjabi music', 'Tamil music'
        ];
        
        const allIndianTracks = [];
        
        for (const query of indianQueries.slice(0, 4)) { // Limit API calls
          const searchResponse = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=5`);
          if (searchResponse.ok) {
            const searchData = await searchResponse.json();
            allIndianTracks.push(...searchData.data);
          }
        }
        
        // Remove duplicates and get top tracks
        const uniqueTracks = allIndianTracks
          .filter((track, index, self) => 
            index === self.findIndex(t => t.id === track.id)
          )
          .slice(0, limit);
        
        tracks = uniqueTracks;
      } catch (indianError) {
        console.log('Indian tracks fallback to global');
      }
    }
    
    // Fallback to global chart or if Indian search failed
    if (tracks.length === 0) {
      const response = await fetch(`https://api.deezer.com/chart/0/tracks?limit=${limit}`);
      if (!response.ok) {
        throw new Error('Failed to fetch from Deezer API');
      }
      const data = await response.json();
      tracks = data.data;
    }
    
    // Transform Deezer data to our format with better image handling
    const formattedTracks = tracks.map((track, index) => ({
      id: track.id,
      title: track.title,
      artist: track.artist.name,
      album: track.album.title,
      duration: track.duration,
      preview: track.preview,
      // Use high quality images with fallbacks
      cover: track.album.cover_xl || 
             track.album.cover_big || 
             track.album.cover_medium || 
             track.album.cover_small ||
             track.artist.picture_medium ||
             'https://via.placeholder.com/300x300/6366f1/white?text=' + encodeURIComponent(track.title.substring(0, 2)),
      position: track.position || index + 1,
      // Add genre and language info for better categorization
      genre: track.album.genre_id ? `Genre ${track.album.genre_id}` : 'Music',
      language: track.title.match(/[\u0900-\u097F]/) ? 'Hindi' : 
                track.title.match(/[\u0C00-\u0C7F]/) ? 'Telugu' : 
                track.title.match(/[\u0B80-\u0BFF]/) ? 'Tamil' : 'English'
    }));
    
    res.json({ data: formattedTracks });
  } catch (error) {
    console.error('Error fetching trending tracks:', error);
    res.status(500).json({ 
      message: 'Failed to fetch trending tracks',
      error: error.message 
    });
  }
});

// Enhanced music search with Indian music focus and better images
app.get('/api/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }
    
    const fetch = (await import('node-fetch')).default;
    let searchResults = [];
    
    // Enhanced search with Indian music prioritization
    const searchQueries = [q];
    
    // If searching for English terms, also search for Indian equivalents
    const indianKeywords = {
      'love': 'pyar hindi',
      'song': 'gana bollywood',
      'music': 'sangeet hindi',
      'dance': 'nach bollywood',
      'party': 'party hindi punjabi'
    };
    
    // Add Indian search variants
    const lowerQ = q.toLowerCase();
    for (const [english, indian] of Object.entries(indianKeywords)) {
      if (lowerQ.includes(english)) {
        searchQueries.push(indian);
        break;
      }
    }
    
    // Also add popular Indian artists if searching for generic terms
    if (lowerQ.includes('hindi') || lowerQ.includes('bollywood') || lowerQ.includes('indian')) {
      searchQueries.push(`${q} Arijit Singh`);
      searchQueries.push(`${q} Shreya Ghoshal`);
    }
    
    // Perform searches
    for (const query of searchQueries.slice(0, 3)) { // Limit API calls
      try {
        const response = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=15`);
        if (response.ok) {
          const data = await response.json();
          searchResults.push(...data.data);
        }
      } catch (searchError) {
        console.log(`Search failed for query: ${query}`);
      }
    }
    
    // Remove duplicates
    const uniqueTracks = searchResults
      .filter((track, index, self) => 
        index === self.findIndex(t => t.id === track.id)
      )
      .slice(0, 20);
    
    // Transform Deezer data to our format with enhanced image handling
    const tracks = uniqueTracks.map(track => ({
      id: track.id,
      title: track.title,
      artist: track.artist.name,
      album: track.album.title,
      duration: track.duration,
      preview: track.preview,
      // Use highest quality images available with multiple fallbacks
      cover: track.album.cover_xl || 
             track.album.cover_big || 
             track.album.cover_medium || 
             track.album.cover_small ||
             track.artist.picture_xl ||
             track.artist.picture_big ||
             track.artist.picture_medium ||
             `https://via.placeholder.com/300x300/3b82f6/white?text=${encodeURIComponent(track.title.substring(0, 2))}`,
      // Add additional metadata
      genre: track.album.genre_id ? `Genre ${track.album.genre_id}` : 'Music',
      language: track.title.match(/[\u0900-\u097F]/) ? 'Hindi' : 
                track.title.match(/[\u0C00-\u0C7F]/) ? 'Telugu' : 
                track.title.match(/[\u0B80-\u0BFF]/) ? 'Tamil' : 
                track.title.match(/[\u0A80-\u0AFF]/) ? 'Punjabi' : 'English',
      popularity: track.rank || 0
    }));
    
    res.json({ data: tracks });
  } catch (error) {
    console.error('Error searching tracks:', error);
    res.status(500).json({ 
      message: 'Failed to search tracks',
      error: error.message 
    });
  }
});

const PORT = 5000;

// Start server
const server = app.listen(PORT, () => {
  console.log(`✅ Stable backend server running on http://localhost:${PORT}`);
});

// Handle process termination gracefully
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

// Indian music specific endpoint - Simplified and more reliable
app.get('/api/indian/trending', async (req, res) => {
  try {
    const limit = req.query.limit || 20;
    const fetch = (await import('node-fetch')).default;
    
    console.log('Fetching Indian music...');
    
    // Start with popular Bollywood/Indian searches
    const indianSearches = [
      'Arijit Singh',
      'Bollywood',
      'Hindi songs',
      'Shreya Ghoshal'
    ];
    
    let allTracks = [];
    
    // Try each search sequentially
    for (const searchTerm of indianSearches) {
      try {
        console.log(`Searching for: ${searchTerm}`);
        const searchUrl = `https://api.deezer.com/search?q=${encodeURIComponent(searchTerm)}&limit=5`;
        const response = await fetch(searchUrl);
        
        if (response.ok) {
          const data = await response.json();
          console.log(`Found ${data.data.length} tracks for ${searchTerm}`);
          if (data.data && data.data.length > 0) {
            allTracks.push(...data.data);
          }
        } else {
          console.log(`Failed to search for ${searchTerm}: ${response.status}`);
        }
      } catch (error) {
        console.log(`Error searching for ${searchTerm}:`, error.message);
      }
    }
    
    console.log(`Total tracks found: ${allTracks.length}`);
    
    // If no tracks found from searches, try fallback
    if (allTracks.length === 0) {
      try {
        console.log('Using fallback: global chart');
        const fallbackResponse = await fetch('https://api.deezer.com/chart/0/tracks?limit=10');
        if (fallbackResponse.ok) {
          const fallbackData = await fallbackResponse.json();
          allTracks = fallbackData.data || [];
        }
      } catch (fallbackError) {
        console.log('Fallback also failed:', fallbackError.message);
      }
    }
    
    // Remove duplicates
    const uniqueTracks = allTracks
      .filter((track, index, self) => 
        index === self.findIndex(t => t.id === track.id)
      )
      .slice(0, limit);
    
    // Format the response
    const formattedTracks = uniqueTracks.map((track, index) => ({
      id: track.id,
      title: track.title,
      artist: track.artist?.name || 'Unknown Artist',
      album: track.album?.title || 'Unknown Album',
      duration: track.duration || 200,
      preview: track.preview,
      cover: track.album?.cover_xl || 
             track.album?.cover_big || 
             track.album?.cover_medium || 
             track.album?.cover_small ||
             `https://via.placeholder.com/300x300/f59e0b/white?text=${encodeURIComponent((track.title || 'M').substring(0, 2))}`,
      position: index + 1,
      genre: 'Indian',
      language: 'Hindi'
    }));
    
    console.log(`Returning ${formattedTracks.length} formatted tracks`);
    res.json({ data: formattedTracks });
    
  } catch (error) {
    console.error('Error in Indian music endpoint:', error);
    res.status(500).json({ 
      message: 'Failed to fetch Indian music',
      error: error.message,
      data: []
    });
  }
});

// Keep process alive
setInterval(() => {
  // Heartbeat to prevent process from exiting
}, 30000);
