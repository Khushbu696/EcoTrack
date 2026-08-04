const mongoose = require('mongoose');
const Challenge = require('../models/Challenge');

const seedChallenges = async () => {
  try {
    const count = await Challenge.countDocuments();
    if (count === 0) {
      console.log('Seeding standard challenges...');
      const now = new Date();
      const end = new Date();
      end.setDate(now.getDate() + 30);

      await Challenge.create([
        {
          title: '30-Day Zero Waste Challenge',
          description: 'Produce zero landfill waste for an entire month. Compost, recycle, and refuse single-use items.',
          category: 'waste',
          icon: '♻️',
          points: 500,
          difficulty: 'Hard',
          duration: '30 days',
          featured: true,
          startDate: now,
          endDate: end,
        },
        {
          title: 'Cycle to Work Week',
          description: 'Ditch the car and cycle or walk to work every day this week. Track your commute miles.',
          category: 'transport',
          icon: '🚴',
          points: 200,
          difficulty: 'Medium',
          duration: '7 days',
          featured: false,
          startDate: now,
          endDate: new Date(new Date().setDate(now.getDate() + 7)),
        },
        {
          title: 'Water Conservation Sprint',
          description: 'Reduce your household water usage by 20% in two weeks using simple daily habits.',
          category: 'water',
          icon: '💧',
          points: 300,
          difficulty: 'Medium',
          duration: '14 days',
          featured: true,
          startDate: now,
          endDate: new Date(new Date().setDate(now.getDate() + 14)),
        },
        {
          title: 'Plant-Based Month',
          description: 'Go entirely plant-based for the month. Share recipes and tips with the community.',
          category: 'food',
          icon: '🥗',
          points: 600,
          difficulty: 'Hard',
          duration: '30 days',
          featured: true,
          startDate: now,
          endDate: end,
        },
        {
          title: 'Energy Audit Weekend',
          description: 'Audit your home energy use, unplug idle devices, and switch to energy-saving settings.',
          category: 'energy',
          icon: '⚡',
          points: 150,
          difficulty: 'Easy',
          duration: '2 days',
          featured: false,
          startDate: now,
          endDate: new Date(new Date().setDate(now.getDate() + 2)),
        },
      ]);
      console.log('Seeding completed successfully.');
    }
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
  }
};

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Seed challenges
    await seedChallenges();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
