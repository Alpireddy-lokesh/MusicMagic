# Music Search Engine App

A full-stack app where users can search for songs, artists, albums, or genres and get results instantly using the Deezer API.

## Features

### Frontend Features
- 🔍 **Search bar with auto-suggestions** - Type and get instant song suggestions
- 📱 **Responsive design** - Works on desktop and mobile devices
- 🎵 **Search results** - Display song title, artist, album cover, and duration
- ▶️ **Audio preview** - 30-second preview for each track
- 🔧 **Filters** - Filter by genre, language, release year, and result count
- 🔥 **Trending songs** - Discover what's popular right now
- ❤️ **Favorites** - Save favorite tracks (stored in localStorage)
- 🎧 **Audio player** - Built-in audio player with controls

### Backend Features
- 🌐 **Deezer API integration** - Access to millions of tracks
- 🔍 **Search endpoints** - Search tracks, artists, albums, or all
- 📊 **Trending endpoints** - Get trending tracks, artists, and albums
- 📄 **Pagination support** - Handle large result sets efficiently
- 🚀 **Fast API responses** - Optimized data formatting
- 🔧 **Error handling** - Comprehensive error handling and logging

## Tech Stack
- **Frontend:** React (Next.js), Tailwind CSS
- **Backend:** Node.js, Express.js, Deezer API
- **Storage:** localStorage (for favorites)
- **Styling:** Tailwind CSS with responsive design

## Project Structure
```
ai-practicing/
├── frontend/          # React/Next.js frontend application
│   ├── components/    # Reusable React components
│   ├── pages/         # Next.js pages
│   ├── styles/        # CSS styles
│   └── package.json   # Frontend dependencies
├── backend/           # Node.js/Express backend API
│   ├── routes/        # API route handlers
│   ├── controllers/   # Business logic controllers
│   ├── index.js       # Main server file
│   └── package.json   # Backend dependencies
└── README.md          # This file
```

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone and navigate to the project:**
   ```bash
   cd ai-practicing
   ```

2. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd ../backend
   npm install
   ```

4. **Start the backend server:**
   ```bash
   npm start
   ```
   Backend will run on http://localhost:5000

5. **Start the frontend server (in a new terminal):**
   ```bash
   cd ../frontend
   npm run dev
   ```
   Frontend will run on http://localhost:3000

### Using VS Code Tasks

If you're using VS Code, you can use the built-in tasks:

1. **Open Command Palette** (Ctrl+Shift+P / Cmd+Shift+P)
2. **Type "Tasks: Run Task"**
3. **Select one of:**
   - "Start Backend Server" - Starts only the backend
   - "Start Frontend Server" - Starts only the frontend  
   - "Start Both Servers" - Starts both servers simultaneously

## API Endpoints

### Search Endpoints
- `GET /api/search/tracks?q={query}` - Search for tracks
- `GET /api/search/artists?q={query}` - Search for artists
- `GET /api/search/albums?q={query}` - Search for albums
- `GET /api/search/all?q={query}` - Search all categories

### Trending Endpoints
- `GET /api/trending/tracks` - Get trending tracks
- `GET /api/trending/artists` - Get trending artists
- `GET /api/trending/albums` - Get trending albums

### Health Check
- `GET /api/health` - Server health status

### Query Parameters
- `q` - Search query (required for search endpoints)
- `limit` - Number of results (default: 25, max: 50)
- `index` - Pagination offset (default: 0)

## Usage Guide

### Searching for Music
1. **Use the search bar** - Type any song, artist, or album name
2. **Auto-suggestions** - Get instant suggestions as you type
3. **Apply filters** - Use the filter options below the search bar
4. **View results** - Switch between Tracks, Artists, and Albums tabs

### Playing Music
1. **Click the play button** on any track with a preview
2. **Audio player appears** at the bottom of the screen
3. **Control playback** - Play/pause, seek, adjust volume
4. **Close player** - Click the X button to stop and close

### Managing Favorites
1. **Add to favorites** - Click the heart icon on any track
2. **View favorites** - Click the "Favorites" tab in the navigation
3. **Remove favorites** - Click the heart icon again to remove
4. **Clear all** - Use the "Clear All" button in the Favorites section

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (.env)
```
DEEZER_API_URL=https://api.deezer.com
PORT=5000
```

## Deployment

### Frontend (Vercel/Netlify)
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set output directory: `out` (for static export) or `.next` (for SSR)
4. Add environment variable: `NEXT_PUBLIC_API_URL=your-backend-url`

### Backend (Render/Vercel)
1. Connect your Git repository
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Add environment variables as needed

## Development Notes

- **API Rate Limits:** Deezer API has rate limits, so implement caching for production
- **CORS:** Backend is configured to accept requests from any origin for development
- **Error Handling:** Both frontend and backend include comprehensive error handling
- **Responsive Design:** UI is fully responsive and works on all device sizes
- **Performance:** Components are optimized with proper React patterns

## Troubleshooting

### Common Issues
1. **Port conflicts:** Change ports in package.json scripts if needed
2. **CORS errors:** Ensure backend CORS is properly configured
3. **API errors:** Check Deezer API status and internet connection
4. **Build errors:** Ensure all dependencies are installed correctly

### Getting Help
- Check the browser console for frontend errors
- Check the terminal output for backend errors
- Ensure both servers are running on the correct ports
- Verify environment variables are set correctly

---

**Note:** This project uses placeholder images. Replace them with actual assets as needed for production use.
