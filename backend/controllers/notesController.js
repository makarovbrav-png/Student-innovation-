const db = require('../config/db');

exports.getNotes = async (req, res) => {
    try {
        const [notes] = await db.execute(
            'SELECT n.*, s.name as subject_name FROM notes n LEFT JOIN subjects s ON n.subject_id = s.id WHERE n.user_id = ? ORDER BY n.updated_at DESC',
            [req.user.id]
        );
        res.json(notes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.addNote = async (req, res) => {
    const { subject_id, title, content, tags } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO notes (user_id, subject_id, title, content, tags) VALUES (?, ?, ?, ?, ?)',
            [req.user.id, subject_id, title, content, tags]
        );
        res.json({ id: result.insertId, subject_id, title, content, tags });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateNote = async (req, res) => {
    const { title, content, tags, subject_id } = req.body;
    try {
        await db.execute(
            'UPDATE notes SET title = ?, content = ?, tags = ?, subject_id = ? WHERE id = ? AND user_id = ?',
            [title, content, tags, subject_id, req.params.id, req.user.id]
        );
        res.json({ msg: 'Note updated' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.deleteNote = async (req, res) => {
    try {
        await db.execute('DELETE FROM notes WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
        res.json({ msg: 'Note deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
