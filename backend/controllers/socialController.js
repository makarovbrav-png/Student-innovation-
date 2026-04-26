const db = require('../config/db');

exports.getQuestions = async (req, res) => {
    try {
        const [questions] = await db.execute(
            'SELECT q.*, u.username, s.name as subject_name FROM questions q JOIN users u ON q.user_id = u.id LEFT JOIN subjects s ON q.subject_id = s.id ORDER BY q.created_at DESC'
        );
        res.json(questions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.addQuestion = async (req, res) => {
    const { title, content, subject_id } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO questions (user_id, title, content, subject_id) VALUES (?, ?, ?, ?)',
            [req.user.id, title, content, subject_id]
        );
        res.json({ id: result.insertId, title, content, subject_id });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getAnswers = async (req, res) => {
    try {
        const [answers] = await db.execute(
            'SELECT a.*, u.username FROM answers a JOIN users u ON a.user_id = u.id WHERE a.question_id = ? ORDER BY a.created_at ASC',
            [req.params.id]
        );
        res.json(answers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.addAnswer = async (req, res) => {
    const { content } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO answers (question_id, user_id, content) VALUES (?, ?, ?)',
            [req.params.id, req.user.id, content]
        );
        // Reward user with points for answering
        await db.execute('UPDATE users SET points = points + 10 WHERE id = ?', [req.user.id]);
        res.json({ id: result.insertId, content });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getLeaderboard = async (req, res) => {
    try {
        const [users] = await db.execute(
            'SELECT id, username, points FROM users ORDER BY points DESC LIMIT 10'
        );
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
