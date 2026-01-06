const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const WorkoutItem = sequelize.define('WorkoutItem', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    sets: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    reps: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    weight: {
        type: DataTypes.FLOAT, // Weight in kg/lbs
        allowNull: true
    }
});

module.exports = WorkoutItem;
