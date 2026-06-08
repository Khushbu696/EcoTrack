const Goal = require('../models/Goal');
const User = require('../models/User');

// @desc    Get goals
// @route   GET /api/goals
// @access  Private
const getGoals = async (req, res, next) => {
  try {
    const goals = await Goal.find({ userId: req.user.id });
    res.status(200).json({
      success: true,
      message: 'Goals retrieved',
      data: goals,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create goal
// @route   POST /api/goals
// @access  Private
const createGoal = async (req, res, next) => {
  try {
    const { title, category, targetValue } = req.body;

    if (!title || !category || !targetValue) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    const goal = await Goal.create({
      title,
      category,
      targetValue,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Goal created',
      data: goal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update goal progress
// @route   PUT /api/goals/:id
// @access  Private
const updateGoalProgress = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      res.status(404);
      throw new Error('Goal not found');
    }

    // Check for user
    if (goal.userId.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.id,
      { currentProgress: req.body.currentProgress },
      { new: true }
    );

    // If goal completed, add eco points
    if (updatedGoal.currentProgress >= updatedGoal.targetValue && goal.currentProgress < goal.targetValue) {
      const user = await User.findById(req.user.id);
      user.ecoPoints += 100; // Add 100 points for completing a goal
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: 'Goal updated',
      data: updatedGoal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete goal
// @route   DELETE /api/goals/:id
// @access  Private
const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      res.status(404);
      throw new Error('Goal not found');
    }

    // Check for user
    if (goal.userId.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await goal.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Goal deleted',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGoals,
  createGoal,
  updateGoalProgress,
  deleteGoal,
};
