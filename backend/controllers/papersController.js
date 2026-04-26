const db = require('../config/db');

exports.getPastPapers = async (req, res) => {
    const { subject, year, difficulty } = req.query;
    try {
        let query = 'SELECT * FROM past_papers WHERE 1=1';
        let params = [];

        if (subject) {
            query += ' AND subject_name = ?';
            params.push(subject);
        }
        if (year) {
            query += ' AND year = ?';
            params.push(year);
        }
        if (difficulty) {
            query += ' AND difficulty = ?';
            params.push(difficulty);
        }

        const [papers] = await db.execute(query, params);
        res.json(papers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.uploadPaper = async (req, res) => {
    const { subject_name, year, difficulty, file_url } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO past_papers (subject_name, year, difficulty, file_url, uploaded_by) VALUES (?, ?, ?, ?, ?)',
            [subject_name, year, difficulty, file_url, req.user.id]
        );
        res.json({ id: result.insertId, subject_name, year, difficulty });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
