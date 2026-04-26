const db = require('../config/db');

exports.getTracks = async (req, res) => {
    const { mode } = req.query; // 'focus', 'lofi', 'ambient'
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

exports.getUserPreferences = async (req, res) => {
    try {
        const [prefs] = await db.execute(
            'SELECT * FROM user_music_preferences WHERE user_id = ?',
            [req.user.id]
        );
        res.json(prefs[0] || {});
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateUserPreferences = async (req, res) => {
    const { favorite_genre, focus_mode_pref } = req.body;
    try {
        const [existing] = await db.execute('SELECT id FROM user_music_preferences WHERE user_id = ?', [req.user.id]);
        if (existing.length > 0) {
            await db.execute(
                'UPDATE user_music_preferences SET favorite_genre = ?, focus_mode_pref = ? WHERE user_id = ?',
                [favorite_genre, focus_mode_pref, req.user.id]
            );
        } else {
            await db.execute(
                'INSERT INTO user_music_preferences (user_id, favorite_genre, focus_mode_pref) VALUES (?, ?, ?)',
                [req.user.id, favorite_genre, focus_mode_pref]
            );
        }
        res.json({ msg: 'Preferences updated' });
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
