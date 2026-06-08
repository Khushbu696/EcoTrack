const User = require('../models/User');

// @desc    Get user data
// @route   GET /api/users/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.status(200).json({
      success: true,
      message: 'User data retrieved',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMe,
};
