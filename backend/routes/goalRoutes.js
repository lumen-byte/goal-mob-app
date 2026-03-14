const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');

router.get('/', goalController.fetchAllGoals);
router.post('/', goalController.addGoal);

router.put('/:id', goalController.modifyGoal);
router.delete('/:id', goalController.removeGoal);

router.patch('/:id/complete', goalController.setGoalCompleted);

module.exports = router;
