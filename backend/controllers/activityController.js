const Activity = require('../models/Activity');

// @desc    Get user activities
// @route   GET /api/activities
// @access  Private
const getActivities = async (req, res, next) => {
  try {
    const activities = await Activity.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: 'Activities retrieved',
      data: activities,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getActivities,
};
