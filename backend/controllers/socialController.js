const db = require('../config/db');

exports.getGroups = async (req, res) => {
    try {
        const [groups] = await db.execute(
            'SELECT g.* FROM study_groups g JOIN group_members gm ON g.id = gm.group_id WHERE gm.user_id = ?',
            [req.user.id]
        );
        res.json(groups);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getMessages = async (req, res) => {
    const { groupId } = req.params;
    try {
        const [messages] = await db.execute(
            'SELECT m.*, u.username FROM messages m JOIN users u ON m.sender_id = u.id WHERE m.group_id = ? ORDER BY m.sent_at ASC',
            [groupId]
        );
        res.json(messages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.sendMessage = async (req, res) => {
    const { group_id, content } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO messages (group_id, sender_id, content) VALUES (?, ?, ?)',
            [group_id, req.user.id, content]
        );
        res.json({ id: result.insertId, group_id, sender_id: req.user.id, content });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.createGroup = async (req, res) => {
    const { name, description } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO study_groups (name, description, created_by) VALUES (?, ?, ?)',
            [name, description, req.user.id]
        );
        const groupId = result.insertId;
        await db.execute('INSERT INTO group_members (group_id, user_id) VALUES (?, ?)', [groupId, req.user.id]);
        res.json({ id: groupId, name, description });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
