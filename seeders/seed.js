const { sequelize, Exercise } = require('../models');

const exercises = [
    { name: 'Push-up', category: 'Strength', muscle_group: 'Chest', description: 'A classic push-up.' },
    { name: 'Pull-up', category: 'Strength', muscle_group: 'Back', description: 'Upper body strength exercise.' },
    { name: 'Squat', category: 'Strength', muscle_group: 'Legs', description: 'Lower body exercise.' },
    { name: 'Running', category: 'Cardio', muscle_group: 'Full Body', description: 'Cardiovascular exercise.' },
    { name: 'Plank', category: 'Strength', muscle_group: 'Core', description: 'Core stability exercise.' },
    { name: 'Deadlift', category: 'Strength', muscle_group: 'Back/Legs', description: 'Compound lift.' },
    { name: 'Bench Press', category: 'Strength', muscle_group: 'Chest', description: 'Chest building exercise.' },
    { name: 'Dumbbell Row', category: 'Strength', muscle_group: 'Back', description: 'Back isolation.' },
    { name: 'Lunge', category: 'Strength', muscle_group: 'Legs', description: 'Unilateral leg exercise.' },
    { name: 'Burpee', category: 'Cardio', muscle_group: 'Full Body', description: 'Full body conditioning.' }
];

async function seed() {
    try {
        await sequelize.sync({ force: true }); // Recreate tables
        console.log('Database synced.');

        await Exercise.bulkCreate(exercises);
        console.log('Exercises seeded.');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
