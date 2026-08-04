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

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
  try {
    const { name, bio, location } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    user.name = name || user.name;
    user.bio = bio !== undefined ? bio : user.bio;
    user.location = location !== undefined ? location : user.location;

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        _id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
        points: updatedUser.points,
        streak: updatedUser.streak,
        carbonSaved: updatedUser.carbonSaved,
        goalsCompleted: updatedUser.goalsCompleted,
        challengesWon: updatedUser.challengesWon,
        level: updatedUser.level,
        levelNum: updatedUser.levelNum,
        bio: updatedUser.bio,
        location: updatedUser.location,
        badges: updatedUser.badges,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get leaderboard
// @route   GET /api/users/leaderboard
// @access  Private
const getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find()
      .sort({ points: -1 })
      .limit(10)
      .select('name points avatar level');

    const formatted = users.map((u, i) => ({
      rank: i + 1,
      name: u.name,
      points: u.points,
      avatar: u.avatar || '🌿',
      level: u.level || 'Green Starter',
      isCurrentUser: u._id.toString() === req.user.id,
    }));

    res.status(200).json({
      success: true,
      message: 'Leaderboard retrieved',
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMe,
  updateUserProfile,
  getLeaderboard,
};
