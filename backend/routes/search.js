const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

// Search for tracks, artists, albums
router.get('/tracks', searchController.searchTracks);
router.get('/artists', searchController.searchArtists);
router.get('/albums', searchController.searchAlbums);
router.get('/all', searchController.searchAll);

module.exports = router;
