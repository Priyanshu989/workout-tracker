const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Workout = sequelize.define('Workout', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    date: {
        type: DataTypes.DATEONLY, // For tracking when it happened
        allowNull: true
    },
    scheduled_at: {
        type: DataTypes.DATE, // For future scheduling
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('pending', 'completed'),
        defaultValue: 'pending'
    },
    notes: {
        type: DataTypes.TEXT
    }
});

module.exports = Workout;
