const mongoose = require('mongoose');

const upgradeSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['tapPower', 'energy', 'passive']
  },
  maxLevel: {
    type: Number,
    required: true
  },
  baseCost: {
    type: Number,
    required: true
  },
  costMultiplier: {
    type: Number,
    required: true
  },
  effect: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Upgrade', upgradeSchema);
