const Goal = require('../models/Goal');

async function fetchAllGoals(req, res) {
    try {
        const goalList = await Goal.find().sort({ createdAt: -1 });
        return res.status(200).json(goalList);
    } catch (err) {
        return res.status(500).json({ errorMessage: err.message });
    }
}

async function addGoal(req, res) {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ errorMessage: 'Title and description are required fields.' });
        }

        const newGoal = await Goal.create({
            title,
            description,
            status: 'pending'
        });

        return res.status(201).json(newGoal);
    } catch (err) {
        return res.status(500).json({ errorMessage: err.message });
    }
}

async function modifyGoal(req, res) {
    try {
        const { title, description } = req.body;
        const existingGoal = await Goal.findById(req.params.id);

        if (!existingGoal) {
            return res.status(404).json({ errorMessage: 'Requested goal could not be found.' });
        }

        existingGoal.title = title || existingGoal.title;
        existingGoal.description = description || existingGoal.description;

        const savedGoal = await existingGoal.save();
        return res.status(200).json(savedGoal);
    } catch (err) {
        return res.status(500).json({ errorMessage: err.message });
    }
}

async function setGoalCompleted(req, res) {
    try {
        const targetGoal = await Goal.findById(req.params.id);

        if (!targetGoal) {
            return res.status(404).json({ errorMessage: 'Requested goal could not be found.' });
        }

        targetGoal.status = 'completed';
        const updatedGoal = await targetGoal.save();

        return res.status(200).json(updatedGoal);
    } catch (err) {
        return res.status(500).json({ errorMessage: err.message });
    }
}

async function removeGoal(req, res) {
    try {
        const goalToRemove = await Goal.findById(req.params.id);

        if (!goalToRemove) {
            return res.status(404).json({ errorMessage: 'Requested goal could not be found.' });
        }

        await goalToRemove.deleteOne();
        return res.status(200).json({ id: req.params.id, message: 'Goal successfully deleted.' });
    } catch (err) {
        return res.status(500).json({ errorMessage: err.message });
    }
}

module.exports = {
    fetchAllGoals,
    addGoal,
    modifyGoal,
    setGoalCompleted,
    removeGoal
};
