const express = require('express');
const router = express.Router();
const plannerController = require('../controllers/plannerController');
const auth = require('../middleware/auth');

router.get('/subjects', auth, plannerController.getSubjects);
router.post('/subjects', auth, plannerController.addSubject);
router.get('/plans', auth, plannerController.getStudyPlans);
router.post('/plans', auth, plannerController.createStudyPlan);
router.put('/plans/:id', auth, plannerController.updateStudyPlanStatus);

module.exports = router;
