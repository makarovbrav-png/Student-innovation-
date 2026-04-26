const db = require('../config/db');

// Subject Controllers
exports.getSubjects = async (req, res) => {
    try {
        const [subjects] = await db.execute('SELECT * FROM subjects WHERE user_id = ?', [req.user.id]);
        res.json(subjects);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.addSubject = async (req, res) => {
    const { name, color_code } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO subjects (user_id, name, color_code) VALUES (?, ?, ?)',
            [req.user.id, name, color_code]
        );
        res.json({ id: result.insertId, name, color_code });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Study Plan Controllers (Smart Planner Logic)
exports.getStudyPlans = async (req, res) => {
    try {
        const [plans] = await db.execute(
            'SELECT sp.*, s.name as subject_name, s.color_code FROM study_plans sp JOIN subjects s ON sp.subject_id = s.id WHERE sp.user_id = ? ORDER BY sp.start_time ASC',
            [req.user.id]
        );
        res.json(plans);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.createStudyPlan = async (req, res) => {
    const { subject_id, title, start_time, end_time, priority } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO study_plans (user_id, subject_id, title, start_time, end_time, priority) VALUES (?, ?, ?, ?, ?, ?)',
            [req.user.id, subject_id, title, start_time, end_time, priority || 1]
        );
        res.json({ id: result.insertId, subject_id, title, start_time, end_time, priority });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateStudyPlanStatus = async (req, res) => {
    const { status } = req.body;
    try {
        await db.execute(
            'UPDATE study_plans SET status = ? WHERE id = ? AND user_id = ?',
            [status, req.params.id, req.user.id]
        );
        res.json({ msg: 'Status updated' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
