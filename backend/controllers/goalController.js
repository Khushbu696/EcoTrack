const Goal = require('../models/Goal');
const User = require('../models/User');
const Activity = require('../models/Activity');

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
    const { title, category, description, target, unit, points } = req.body;

    if (!title || !category || !target) {
      res.status(400);
      throw new Error('Please add title, category, and target');
    }

    const goal = await Goal.create({
      title,
      category,
      description: description || '',
      target: Number(target),
      progress: 0,
      unit: unit || 'days',
      points: Number(points) || Number(target) * 10,
      userId: req.user.id,
    });

    // Log Activity
    await Activity.create({
      userId: req.user.id,
      type: 'goal_created',
      icon: '🎯',
      title: `Set a new goal: "${title}"`,
      description: `Target: ${target} ${unit || 'days'} for ${Number(points) || Number(target) * 10} points.`,
      points: 0,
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
const updateGoal = async (req, res, next) => {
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

    const oldProgress = goal.progress;
    const { progress } = req.body;

    if (progress === undefined) {
      res.status(400);
      throw new Error('Please provide progress value');
    }

    goal.progress = Math.min(Number(progress), goal.target);
    const updatedGoal = await goal.save();

    // Check if goal completed in this update
    const isNowCompleted = updatedGoal.progress >= updatedGoal.target;
    const wasCompletedBefore = oldProgress >= goal.target;

    if (isNowCompleted && !wasCompletedBefore) {
      // Reward user
      const user = await User.findById(req.user.id);
      const pointsEarned = goal.points || 150;
      const carbonSaved = Number((pointsEarned * 0.1).toFixed(2));

      user.points += pointsEarned;
      user.goalsCompleted += 1;
      user.carbonSaved = Number((user.carbonSaved + carbonSaved).toFixed(2));

      // Level Progression logic
      user.levelNum = Math.floor(user.points / 250) + 1;
      user.level = user.levelNum >= 5 ? 'Eco Warrior' : user.levelNum >= 3 ? 'Earth Guardian' : 'Green Starter';

      // Badge Unlock logic
      user.badges = user.badges.map((badge) => {
        if (badge.id === 1 && !badge.earned) {
          // Completed first goal badge
          return { ...badge, earned: true };
        }
        if (badge.id === 2 && goal.category === 'water' && !badge.earned) {
          // Water saver badge
          return { ...badge, earned: true };
        }
        if (badge.id === 3 && goal.category === 'energy' && !badge.earned) {
          // Energy ninja badge
          return { ...badge, earned: true };
        }
        if (badge.id === 4 && goal.category === 'waste' && !badge.earned) {
          // Zero waste hero badge
          return { ...badge, earned: true };
        }
        return badge;
      });

      await user.save();

      // Log Completed Activity
      await Activity.create({
        userId: req.user.id,
        type: 'goal_completed',
        icon: '🎯',
        title: `Completed: "${goal.title}"!`,
        description: `Earned ${pointsEarned} points and saved ${carbonSaved} kg CO₂.`,
        points: pointsEarned,
      });
    } else {
      // Just progress update
      await Activity.create({
        userId: req.user.id,
        type: 'goal_progress',
        icon: '📈',
        title: `Updated "${goal.title}" progress`,
        description: `${updatedGoal.progress} of ${goal.target} ${goal.unit} completed.`,
        points: 0,
      });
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
  updateGoal,
  deleteGoal,
};
