const { Workout, WorkoutItem, Exercise, sequelize } = require('../models');

exports.getStats = async (req, res) => {
    try {
        const totalWorkouts = await Workout.count({
            where: { user_id: req.user.id, status: 'completed' }
        });

        // Group by Exercise Category (This is a bit complex with Sequelize basic, doing simple JS agg for prototype)
        const completedWorkouts = await Workout.findAll({
            where: { user_id: req.user.id, status: 'completed' },
            include: [{
                model: WorkoutItem,
                include: [Exercise]
            }]
        });

        const categoryStats = {};
        completedWorkouts.forEach(workout => {
            workout.WorkoutItems.forEach(item => {
                const cat = item.Exercise?.category || 'Unknown';
                categoryStats[cat] = (categoryStats[cat] || 0) + 1;
            });
        });

        res.json({
            totalWorkouts,
            categoryStats
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
