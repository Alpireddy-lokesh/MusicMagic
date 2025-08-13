const axios = require('axios');

const DEEZER_API_BASE = process.env.DEEZER_API_URL || 'https://api.deezer.com';

// Search tracks
exports.searchTracks = async (req, res) => {
  try {
    const { q, limit = 25, index = 0 } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const response = await axios.get(`${DEEZER_API_BASE}/search/track`, {
      params: { q, limit, index }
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
      explicit: track.explicit_lyrics
    }));

    res.json({
      data: tracks,
      total: response.data.total,
      next: response.data.next,
      prev: response.data.prev
    });
  } catch (error) {
    console.error('Search tracks error:', error.message);
    res.status(500).json({ error: 'Failed to search tracks' });
  }
};

// Search artists
exports.searchArtists = async (req, res) => {
  try {
    const { q, limit = 25, index = 0 } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const response = await axios.get(`${DEEZER_API_BASE}/search/artist`, {
      params: { q, limit, index }
    });

    const artists = response.data.data.map(artist => ({
      id: artist.id,
      name: artist.name,
      picture: artist.picture_medium,
      nb_album: artist.nb_album,
      nb_fan: artist.nb_fan
    }));

    res.json({
      data: artists,
      total: response.data.total,
      next: response.data.next,
      prev: response.data.prev
    });
  } catch (error) {
    console.error('Search artists error:', error.message);
    res.status(500).json({ error: 'Failed to search artists' });
  }
};

// Search albums
exports.searchAlbums = async (req, res) => {
  try {
    const { q, limit = 25, index = 0 } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const response = await axios.get(`${DEEZER_API_BASE}/search/album`, {
      params: { q, limit, index }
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
      nb_tracks: album.nb_tracks
    }));

    res.json({
      data: albums,
      total: response.data.total,
      next: response.data.next,
      prev: response.data.prev
    });
  } catch (error) {
    console.error('Search albums error:', error.message);
    res.status(500).json({ error: 'Failed to search albums' });
  }
};

// Search all (tracks, artists, albums)
exports.searchAll = async (req, res) => {
  try {
    const { q, limit = 10 } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const [tracksRes, artistsRes, albumsRes] = await Promise.all([
      axios.get(`${DEEZER_API_BASE}/search/track`, { params: { q, limit } }),
      axios.get(`${DEEZER_API_BASE}/search/artist`, { params: { q, limit } }),
      axios.get(`${DEEZER_API_BASE}/search/album`, { params: { q, limit } })
    ]);

    const tracks = tracksRes.data.data.map(track => ({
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
      type: 'track'
    }));

    const artists = artistsRes.data.data.map(artist => ({
      id: artist.id,
      name: artist.name,
      picture: artist.picture_medium,
      nb_album: artist.nb_album,
      nb_fan: artist.nb_fan,
      type: 'artist'
    }));

    const albums = albumsRes.data.data.map(album => ({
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
      type: 'album'
    }));

    res.json({
      tracks: { data: tracks, total: tracksRes.data.total },
      artists: { data: artists, total: artistsRes.data.total },
      albums: { data: albums, total: albumsRes.data.total }
    });
  } catch (error) {
    console.error('Search all error:', error.message);
    res.status(500).json({ error: 'Failed to search' });
  }
};
