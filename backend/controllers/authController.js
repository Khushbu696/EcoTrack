const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Activity = require('../models/Activity');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const defaultBadges = [
  { id: 1, name: 'First Step', icon: '🌱', description: 'Completed first goal', earned: false },
  { id: 2, name: 'Water Saver', icon: '💧', description: 'Saved 100L of water', earned: false },
  { id: 3, name: 'Energy Ninja', icon: '⚡', description: 'Reduced energy 20%', earned: false },
  { id: 4, name: 'Zero Waste Hero', icon: '♻️', description: 'Zero waste for 7 days', earned: false },
  { id: 5, name: 'Community Champion', icon: '🏆', description: 'Won 3 challenges', earned: false },
  { id: 6, name: 'Tree Planter', icon: '🌳', description: 'Planted 10 trees', earned: false },
  { id: 7, name: 'Carbon Crusher', icon: '🌍', description: 'Saved 50kg CO₂', earned: false },
  { id: 8, name: 'Solar Pioneer', icon: '☀️', description: 'Used solar energy 30 days', earned: false },
];

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user with default stats and badges
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      avatar: '🌿',
      points: 100, // Give them 100 welcome points!
      streak: 1, // Start 1-day streak
      carbonSaved: 0.0,
      goalsCompleted: 0,
      challengesWon: 0,
      level: 'Green Starter',
      levelNum: 1,
      bio: 'Eco-conscious citizen on a mission.',
      location: 'Earth',
      badges: defaultBadges,
    });

    if (user) {
      // Create initial signup activity
      await Activity.create({
        userId: user._id,
        type: 'streak',
        icon: '🔥',
        title: 'Joined EcoTrack!',
        description: 'Started your green journey today! Earned 100 points.',
        points: 100,
      });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          _id: user.id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          points: user.points,
          streak: user.streak,
          carbonSaved: user.carbonSaved,
          goalsCompleted: user.goalsCompleted,
          challengesWon: user.challengesWon,
          level: user.level,
          levelNum: user.levelNum,
          bio: user.bio,
          location: user.location,
          badges: user.badges,
          token: generateToken(user._id),
        },
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please add email and password');
    }

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        success: true,
        message: 'User logged in successfully',
        data: {
          _id: user.id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          points: user.points,
          streak: user.streak,
          carbonSaved: user.carbonSaved,
          goalsCompleted: user.goalsCompleted,
          challengesWon: user.challengesWon,
          level: user.level,
          levelNum: user.levelNum,
          bio: user.bio,
          location: user.location,
          badges: user.badges,
          token: generateToken(user._id),
        },
      });
    } else {
      res.status(401);
      throw new Error('Invalid credentials');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
};
