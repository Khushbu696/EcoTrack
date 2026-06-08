const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a goal title'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: ['waste', 'energy', 'water', 'transport', 'food', 'nature'],
    },
    targetValue: {
      type: Number,
      required: [true, 'Please add a target value'],
    },
    currentProgress: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Goal', goalSchema);
