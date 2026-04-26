const db = require('../config/db');

exports.getHelp = async (req, res) => {
    const { topic } = req.body;
    // Mocking AI response for demonstration
    // In production, this would call an LLM API like OpenAI or Claude
    const response = `Here is a simple explanation of ${topic || 'the topic'}:
    It is fundamentally about understanding the core principles and how they apply to problem solving.
    You should focus on the key concepts we've discussed in your notes.`;

    res.json({ response });
};

exports.summarizeNote = async (req, res) => {
    const { noteId } = req.params;
    try {
        const [notes] = await db.execute('SELECT content FROM notes WHERE id = ? AND user_id = ?', [noteId, req.user.id]);
        if (notes.length === 0) return res.status(404).json({ msg: 'Note not found' });

        const content = notes[0].content;
        // Mock summarization
        const summary = `Summary: This note discusses the primary aspects of the subject, highlighting the importance of the mentioned formulas and historical context.`;

        res.json({ summary });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.suggestStudy = async (req, res) => {
    try {
        // Suggest next topic based on progress or weak topics
        const [weakTopics] = await db.execute(
            'SELECT s.name FROM subjects s LEFT JOIN study_plans sp ON s.id = sp.subject_id WHERE s.user_id = ? AND (sp.status = "skipped" OR sp.priority > 2) LIMIT 1',
            [req.user.id]
        );

        const topic = weakTopics.length > 0 ? weakTopics[0].name : 'General Revision';
        res.json({ suggestion: `Based on your performance, you should focus on ${topic} next.` });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
