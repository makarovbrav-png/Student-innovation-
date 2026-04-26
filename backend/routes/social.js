const express = require('express');
const router = express.Router();
const socialController = require('../controllers/socialController');
const auth = require('../middleware/auth');

router.get('/questions', auth, socialController.getQuestions);
router.post('/questions', auth, socialController.addQuestion);
router.get('/questions/:id/answers', auth, socialController.getAnswers);
router.post('/questions/:id/answers', auth, socialController.addAnswer);
router.get('/leaderboard', auth, socialController.getLeaderboard);

module.exports = router;
