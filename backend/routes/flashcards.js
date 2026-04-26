const express = require('express');
const router = express.Router();
const flashcardsController = require('../controllers/flashcardsController');
const auth = require('../middleware/auth');

router.get('/', auth, flashcardsController.getFlashcards);
router.post('/', auth, flashcardsController.addFlashcard);
router.put('/:id/review', auth, flashcardsController.updateReview);

module.exports = router;
