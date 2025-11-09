require('dotenv').config();
const mongoose = require('mongoose');
const Upgrade = require('../models/Upgrade');
const Task = require('../models/Task');

const upgrades = [
  {
    id: 'tapPower',
    name: 'Tap Power',
    type: 'tapPower',
    maxLevel: 50,
    baseCost: 100,
    costMultiplier: 1.5,
    effect: 1,
    description: 'Increases coins earned per tap'
  },
  {
    id: 'energyCapacity',
    name: 'Energy Tank',
    type: 'energy',
    maxLevel: 30,
    baseCost: 200,
    costMultiplier: 1.8,
    effect: 50,
    description: 'Increases maximum energy'
  },
  {
    id: 'energyRegen',
    name: 'Energy Regeneration',
    type: 'energy',
    maxLevel: 25,
    baseCost: 300,
    costMultiplier: 2.0,
    effect: 0.5,
    description: 'Faster energy recovery'
  },
  {
    id: 'autoClicker',
    name: 'Auto Tapper',
    type: 'passive',
    maxLevel: 20,
    baseCost: 1000,
    costMultiplier: 2.5,
    effect: 5,
    description: 'Earns coins automatically'
  }
];

const tasks = [
  {
    id: 'tap_1000',
    title: 'Tap Master',
    description: 'Tap 1000 times',
    type: 'tap',
    target: 1000,
    reward: 500,
    resetDaily: true
  },
  {
    id: 'play_10min',
    title: 'Dedicated Player',
    description: 'Play for 10 minutes',
    type: 'time',
    target: 600,
    reward: 300,
    resetDaily: true
  },
  {
    id: 'upgrade_any',
    title: 'Investor',
    description: 'Purchase any upgrade',
    type: 'upgrade',
    target: 1,
    reward: 200,
    resetDaily: true
  },
  {
    id: 'earn_10k',
    title: 'Money Maker',
    description: 'Earn 10,000 coins',
    type: 'earn',
    target: 10000,
    reward: 1000,
    resetDaily: true
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tap-game');
    
    console.log('Connected to MongoDB');
    
    await Upgrade.deleteMany({});
    await Task.deleteMany({});
    
    await Upgrade.insertMany(upgrades);
    console.log('Upgrades seeded successfully');
    
    await Task.insertMany(tasks);
    console.log('Tasks seeded successfully');
    
    await mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
