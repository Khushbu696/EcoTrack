const Challenge = require('../models/Challenge');
const Activity = require('../models/Activity');
const User = require('../models/User');

// @desc    Get all challenges
// @route   GET /api/challenges
// @access  Private
const getChallenges = async (req, res, next) => {
  try {
    const challenges = await Challenge.find();
    
    // Map challenges to include joined flag based on req.user.id
    const formattedChallenges = challenges.map(c => {
      const isJoined = c.participants.includes(req.user.id);
      return {
        id: c._id,
        title: c.title,
        description: c.description,
        category: c.category,
        icon: c.icon,
        participants: c.participants.length,
        duration: c.duration,
        points: c.points,
        difficulty: c.difficulty,
        featured: c.featured,
        progress: isJoined ? c.progress || 35 : 0, // Mock progress for joined ones
        joined: isJoined,
        startDate: c.startDate,
        endDate: c.endDate,
      };
    });

    res.status(200).json({
      success: true,
      message: 'Challenges retrieved',
      data: formattedChallenges,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a challenge
// @route   POST /api/challenges
// @access  Private
const createChallenge = async (req, res, next) => {
  try {
    const { title, description, category, icon, points, difficulty, duration, featured, startDate, endDate } = req.body;

    if (!title || !description || !startDate || !endDate) {
      res.status(400);
      throw new Error('Please add title, description, startDate, and endDate');
    }

    const challenge = await Challenge.create({
      title,
      description,
      category: category || 'general',
      icon: icon || '🏆',
      points: Number(points) || 100,
      difficulty: difficulty || 'Medium',
      duration: duration || '30 days',
      featured: featured || false,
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

    // Log Activity
    await Activity.create({
      userId: req.user.id,
      type: 'challenge_joined',
      icon: challenge.icon || '🏆',
      title: `Joined "${challenge.title}"`,
      description: `Targeting +${challenge.points} points. Let's do it!`,
      points: 0,
    });

    res.status(200).json({
      success: true,
      message: 'Joined challenge successfully',
      data: {
        id: challenge._id,
        joined: true,
        participants: challenge.participants.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Leave a challenge
// @route   PUT /api/challenges/:id/leave
// @access  Private
const leaveChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      res.status(404);
      throw new Error('Challenge not found');
    }

    if (!challenge.participants.includes(req.user.id)) {
      res.status(400);
      throw new Error('You are not in this challenge');
    }

    challenge.participants = challenge.participants.filter(p => p.toString() !== req.user.id);
    challenge.leaderboard = challenge.leaderboard.filter(l => l.userId.toString() !== req.user.id);
    await challenge.save();

    // Log Activity
    await Activity.create({
      userId: req.user.id,
      type: 'challenge_left',
      icon: '🏳️',
      title: `Left challenge: "${challenge.title}"`,
      description: `Opted out of the challenge commute.`,
      points: 0,
    });

    res.status(200).json({
      success: true,
      message: 'Left challenge successfully',
      data: {
        id: challenge._id,
        joined: false,
        participants: challenge.participants.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getChallenges,
  createChallenge,
  joinChallenge,
  leaveChallenge,
};
