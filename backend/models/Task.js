const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['tap', 'time', 'upgrade', 'referral']
  },
  target: {
    type: Number,
    required: true
  },
  reward: {
    type: Number,
    required: true
  },
  resetDaily: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Task', taskSchema);
