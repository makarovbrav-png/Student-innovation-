const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const auth = require('../middleware/auth');

router.post('/help', auth, aiController.getHelp);
router.post('/summarize/:noteId', auth, aiController.summarizeNote);
router.get('/suggest', auth, aiController.suggestStudy);

module.exports = router;
