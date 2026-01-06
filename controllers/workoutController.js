const { Workout, WorkoutItem, Exercise, sequelize } = require('../models');

// Create a new workout
exports.createWorkout = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { date, scheduled_at, status, notes, exercises } = req.body; // exercises is an array of items

        const workout = await Workout.create({
            user_id: req.user.id,
            date,
            scheduled_at,
            status,
            notes
        }, { transaction: t });

        if (exercises && exercises.length > 0) {
            const workoutItems = exercises.map(ex => ({
                workout_id: workout.id,
                exercise_id: ex.exercise_id,
                sets: ex.sets,
                reps: ex.reps,
                weight: ex.weight
            }));
            await WorkoutItem.bulkCreate(workoutItems, { transaction: t });
        }

        await t.commit();
        res.status(201).json(workout);
    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};

// Get all workouts for a user
exports.getWorkouts = async (req, res) => {
    try {
        const workouts = await Workout.findAll({
            where: { user_id: req.user.id },
            include: [
                {
                    model: WorkoutItem,
                    include: [Exercise]
                }
            ],
            order: [['date', 'DESC'], ['scheduled_at', 'ASC']]
        });
        res.json(workouts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single workout
exports.getWorkout = async (req, res) => {
    try {
        const workout = await Workout.findOne({
            where: { id: req.params.id, user_id: req.user.id },
            include: [
                {
                    model: WorkoutItem,
                    include: [Exercise]
                }
            ]
        });
        if (!workout) return res.status(404).json({ error: 'Workout not found' });
        res.json(workout);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update workout
exports.updateWorkout = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { date, scheduled_at, status, notes, exercises } = req.body;
        const workout = await Workout.findOne({ where: { id: req.params.id, user_id: req.user.id } });

        if (!workout) return res.status(404).json({ error: 'Workout not found' });

        await workout.update({ date, scheduled_at, status, notes }, { transaction: t });

        if (exercises) {
            // For simplicity in this demo, remove all items and recreate them
            // In a real app, you might want difference checking
            await WorkoutItem.destroy({ where: { workout_id: workout.id }, transaction: t });

            const workoutItems = exercises.map(ex => ({
                workout_id: workout.id,
                exercise_id: ex.exercise_id,
                sets: ex.sets,
                reps: ex.reps,
                weight: ex.weight
            }));
            await WorkoutItem.bulkCreate(workoutItems, { transaction: t });
        }

        await t.commit();

        // Fetch updated
        const updatedWorkout = await Workout.findByPk(workout.id, {
            include: [{ model: WorkoutItem, include: [Exercise] }]
        });
        res.json(updatedWorkout);

    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};

// Delete workout
exports.deleteWorkout = async (req, res) => {
    try {
        const workout = await Workout.findOne({ where: { id: req.params.id, user_id: req.user.id } });
        if (!workout) return res.status(404).json({ error: 'Workout not found' });

        await workout.destroy();
        res.json({ message: 'Workout deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
