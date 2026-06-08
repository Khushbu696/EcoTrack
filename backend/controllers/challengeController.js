const Challenge = require('../models/Challenge');

// @desc    Get all challenges
// @route   GET /api/challenges
// @access  Private
const getChallenges = async (req, res, next) => {
  try {
    const challenges = await Challenge.find();
    res.status(200).json({
      success: true,
      message: 'Challenges retrieved',
      data: challenges,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a challenge (Admin only normally, simplified here)
// @route   POST /api/challenges
// @access  Private
const createChallenge = async (req, res, next) => {
  try {
    const { title, description, startDate, endDate } = req.body;

    if (!title || !description || !startDate || !endDate) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    const challenge = await Challenge.create({
      title,
      description,
      startDate,
      endDate,
    });

    res.status(201).json({
      success: true,
      message: 'Challenge created',
      data: challenge,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Join a challenge
// @route   PUT /api/challenges/:id/join
// @access  Private
const joinChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      res.status(404);
      throw new Error('Challenge not found');
    }

    if (challenge.participants.includes(req.user.id)) {
      res.status(400);
      throw new Error('You have already joined this challenge');
    }

    challenge.participants.push(req.user.id);
    challenge.leaderboard.push({ userId: req.user.id, points: 0 });

    await challenge.save();

    res.status(200).json({
      success: true,
      message: 'Joined challenge successfully',
      data: challenge,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getChallenges,
  createChallenge,
  joinChallenge,
};
