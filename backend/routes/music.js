const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');
const auth = require('../middleware/auth');

router.get('/tracks', auth, musicController.getTracks);
router.get('/playlists', auth, musicController.getPlaylists);
router.get('/playlists/:playlistId/tracks', auth, musicController.getPlaylistTracks);
router.get('/preferences', auth, musicController.getUserPreferences);
router.post('/preferences', auth, musicController.updateUserPreferences);

module.exports = router;
