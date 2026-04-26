const db = require('../config/db');

exports.getTracks = async (req, res) => {
    const { mode } = req.query;
    try {
        let query = 'SELECT * FROM tracks';
        let params = [];
        if (mode) {
            query += ' WHERE mode = ?';
            params.push(mode);
        }
        const [tracks] = await db.execute(query, params);
        res.json(tracks);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getPlaylists = async (req, res) => {
    try {
        const [playlists] = await db.execute(
            'SELECT * FROM playlists WHERE user_id = ? OR is_public = TRUE',
            [req.user.id]
        );
        res.json(playlists);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getPlaylistTracks = async (req, res) => {
    try {
        const [tracks] = await db.execute(
            'SELECT t.* FROM tracks t JOIN playlist_tracks pt ON t.id = pt.track_id WHERE pt.playlist_id = ?',
            [req.params.playlistId]
        );
        res.json(tracks);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getUserPreferences = async (req, res) => {
    try {
        const [prefs] = await db.execute('SELECT * FROM user_music_preferences WHERE user_id = ?', [req.user.id]);
        if (prefs.length === 0) {
            return res.json({ preferred_mode: 'light study', volume: 50 });
        }
        res.json(prefs[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateUserPreferences = async (req, res) => {
    const { preferred_mode, last_track_id, volume } = req.body;
    try {
        await db.execute(
            'INSERT INTO user_music_preferences (user_id, preferred_mode, last_track_id, volume) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE preferred_mode = VALUES(preferred_mode), last_track_id = VALUES(last_track_id), volume = VALUES(volume)',
            [req.user.id, preferred_mode, last_track_id, volume]
        );
        res.json({ msg: 'Preferences updated' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
