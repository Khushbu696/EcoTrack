const Goal = require('../models/Goal');
const User = require('../models/User');

// @desc    Get user analytics
// @route   GET /api/analytics
// @access  Private
const getAnalytics = async (req, res, next) => {
  try {
    const goals = await Goal.find({ userId: req.user.id });
    const user = await User.findById(req.user.id);

    const totalGoals = goals.length;
    const completedGoals = goals.filter((g) => g.currentProgress >= g.targetValue).length;
    const activeGoals = totalGoals - completedGoals;

    // Mock carbon footprint estimation based on completed goals and points
    // Assume 1 ecoPoint = 0.5kg of carbon saved roughly (mock logic)
    const carbonSaved = (user.ecoPoints * 0.5).toFixed(2);

    res.status(200).json({
      success: true,
      message: 'Analytics retrieved',
      data: {
        totalGoals,
        completedGoals,
        activeGoals,
        ecoPoints: user.ecoPoints,
        carbonSaved: `${carbonSaved} kg CO2`,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAnalytics,
};
