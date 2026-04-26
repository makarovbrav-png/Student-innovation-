const express = require('express');
const router = express.Router();
const papersController = require('../controllers/papersController');
const auth = require('../middleware/auth');

router.get('/', auth, papersController.getPastPapers);
router.post('/', auth, papersController.uploadPaper);

module.exports = router;
