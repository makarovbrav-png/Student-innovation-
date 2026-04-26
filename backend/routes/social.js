const express = require('express');
const router = express.Router();
const socialController = require('../controllers/socialController');
const auth = require('../middleware/auth');

router.get('/groups', auth, socialController.getGroups);
router.post('/groups', auth, socialController.createGroup);
router.get('/messages/:groupId', auth, socialController.getMessages);
router.post('/messages', auth, socialController.sendMessage);

module.exports = router;
