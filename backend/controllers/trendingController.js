const axios = require('axios');

const DEEZER_API_BASE = process.env.DEEZER_API_URL || 'https://api.deezer.com';

// Get trending tracks
exports.getTrendingTracks = async (req, res) => {
  try {
    const { limit = 25, index = 0 } = req.query;
    
    // Use Deezer chart for trending tracks
    const response = await axios.get(`${DEEZER_API_BASE}/chart/0/tracks`, {
      params: { limit, index }
    });

    const tracks = response.data.data.map(track => ({
      id: track.id,
      title: track.title,
      artist: {
        id: track.artist.id,
        name: track.artist.name,
        picture: track.artist.picture_medium
      },
      album: {
        id: track.album.id,
        title: track.album.title,
        cover: track.album.cover_medium
      },
      duration: track.duration,
      preview: track.preview,
      position: track.position,
      explicit: track.explicit_lyrics
    }));

    res.json({
      data: tracks,
      total: response.data.total
    });
  } catch (error) {
    console.error('Get trending tracks error:', error.message);
    res.status(500).json({ error: 'Failed to get trending tracks' });
  }
};

// Get trending artists
exports.getTrendingArtists = async (req, res) => {
  try {
    const { limit = 25, index = 0 } = req.query;
    
    const response = await axios.get(`${DEEZER_API_BASE}/chart/0/artists`, {
      params: { limit, index }
    });

    const artists = response.data.data.map(artist => ({
      id: artist.id,
      name: artist.name,
      picture: artist.picture_medium,
      nb_album: artist.nb_album,
      nb_fan: artist.nb_fan,
      position: artist.position
    }));

    res.json({
      data: artists,
      total: response.data.total
    });
  } catch (error) {
    console.error('Get trending artists error:', error.message);
    res.status(500).json({ error: 'Failed to get trending artists' });
  }
};

// Get trending albums
exports.getTrendingAlbums = async (req, res) => {
  try {
    const { limit = 25, index = 0 } = req.query;
    
    const response = await axios.get(`${DEEZER_API_BASE}/chart/0/albums`, {
      params: { limit, index }
    });

    const albums = response.data.data.map(album => ({
      id: album.id,
      title: album.title,
      artist: {
        id: album.artist.id,
        name: album.artist.name,
        picture: album.artist.picture_medium
      },
      cover: album.cover_medium,
      release_date: album.release_date,
      nb_tracks: album.nb_tracks,
      position: album.position
    }));

    res.json({
      data: albums,
      total: response.data.total
    });
  } catch (error) {
    console.error('Get trending albums error:', error.message);
    res.status(500).json({ error: 'Failed to get trending albums' });
  }
};
