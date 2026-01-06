const sequelize = require('../config/database');
const User = require('./User');
const Exercise = require('./Exercise');
const Workout = require('./Workout');
const WorkoutItem = require('./WorkoutItem');

// Relationships
User.hasMany(Workout, { foreignKey: 'user_id' });
Workout.belongsTo(User, { foreignKey: 'user_id' });

Workout.hasMany(WorkoutItem, { foreignKey: 'workout_id', onDelete: 'CASCADE' });
WorkoutItem.belongsTo(Workout, { foreignKey: 'workout_id' });

Exercise.hasMany(WorkoutItem, { foreignKey: 'exercise_id' });
WorkoutItem.belongsTo(Exercise, { foreignKey: 'exercise_id' });

module.exports = {
    sequelize,
    User,
    Exercise,
    Workout,
    WorkoutItem
};
