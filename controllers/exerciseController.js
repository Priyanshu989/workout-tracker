const { Exercise } = require('../models');

exports.getAllExercises = async (req, res) => {
    try {
        const exercises = await Exercise.findAll();
        res.json(exercises);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
