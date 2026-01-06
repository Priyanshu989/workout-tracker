const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Exercise = sequelize.define('Exercise', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT
    },
    category: {
        type: DataTypes.STRING, // e.g., Strength, Cardio
        allowNull: false
    },
    muscle_group: {
        type: DataTypes.STRING // e.g., Chest, Back, Legs
    }
});

module.exports = Exercise;
