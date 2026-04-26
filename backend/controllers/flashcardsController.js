const db = require('../config/db');

exports.getFlashcards = async (req, res) => {
    try {
        const [flashcards] = await db.execute(
            'SELECT f.*, s.name as subject_name FROM flashcards f LEFT JOIN subjects s ON f.subject_id = s.id WHERE f.user_id = ? ORDER BY f.next_review_date ASC',
            [req.user.id]
        );
        res.json(flashcards);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.addFlashcard = async (req, res) => {
    const { subject_id, front, back } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO flashcards (user_id, subject_id, front, back, next_review_date) VALUES (?, ?, ?, ?, CURDATE())',
            [req.user.id, subject_id, front, back]
        );
        res.json({ id: result.insertId, subject_id, front, back });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateReview = async (req, res) => {
    const { quality } = req.body; // quality 0-5
    const flashcardId = req.params.id;

    try {
        const [flashcards] = await db.execute('SELECT * FROM flashcards WHERE id = ? AND user_id = ?', [flashcardId, req.user.id]);
        if (flashcards.length === 0) return res.status(404).json({ msg: 'Flashcard not found' });

        let { interval_days, ease_factor } = flashcards[0];

        // Simple SM-2 inspired logic
        if (quality >= 3) {
            if (interval_days === 0) interval_days = 1;
            else if (interval_days === 1) interval_days = 6;
            else interval_days = Math.round(interval_days * ease_factor);

            ease_factor = ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        } else {
            interval_days = 1;
        }

        if (ease_factor < 1.3) ease_factor = 1.3;

        await db.execute(
            'UPDATE flashcards SET next_review_date = DATE_ADD(CURDATE(), INTERVAL ? DAY), interval_days = ?, ease_factor = ? WHERE id = ?',
            [interval_days, interval_days, ease_factor, flashcardId]
        );

        res.json({ msg: 'Flashcard updated' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
