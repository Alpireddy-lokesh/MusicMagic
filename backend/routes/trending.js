const express = require('express');
const router = express.Router();
const trendingController = require('../controllers/trendingController');

// Get trending tracks
router.get('/tracks', trendingController.getTrendingTracks);
router.get('/artists', trendingController.getTrendingArtists);
router.get('/albums', trendingController.getTrendingAlbums);

module.exports = router;
