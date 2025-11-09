const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  coins: {
    type: Number,
    default: 0
  },
  totalCoins: {
    type: Number,
    default: 0
  },
  energy: {
    type: Number,
    default: 100
  },
  maxEnergy: {
    type: Number,
    default: 100
  },
  coinsPerTap: {
    type: Number,
    default: 1
  },
  passiveIncome: {
    type: Number,
    default: 0
  },
  level: {
    type: Number,
    default: 1
  },
  experience: {
    type: Number,
    default: 0
  },
  rank: {
    type: String,
    default: 'Bronze'
  },
  upgrades: {
    tapPower: { type: Number, default: 0 },
    energyCapacity: { type: Number, default: 0 },
    energyRegen: { type: Number, default: 0 },
    autoClicker: { type: Number, default: 0 }
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  loginStreak: {
    type: Number,
    default: 0
  },
  dailyTasksCompleted: [{
    type: String
  }],
  lastTaskReset: {
    type: Date,
    default: Date.now
  },
  referralCode: {
    type: String,
    unique: true
  },
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  referrals: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  activeBooster: {
    type: {
      type: String
    },
    multiplier: Number,
    expiresAt: Date
  },
  achievements: [{
    id: String,
    unlockedAt: Date
  }]
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateReferralCode = function() {
  return this._id.toString().substring(0, 6).toUpperCase() + 
         Math.random().toString(36).substring(2, 6).toUpperCase();
};

module.exports = mongoose.model('User', userSchema);
