const express = require('express');
const router = express.Router();
const {
    getGoals,
    createGoal,
    updateGoal,
    markGoalAsCompleted,
    deleteGoal
} = require('../controllers/goalController');

router.route('/').get(getGoals).post(createGoal);
router.route('/:id').put(updateGoal).delete(deleteGoal);
router.patch('/:id/complete', markGoalAsCompleted);

module.exports = router;
