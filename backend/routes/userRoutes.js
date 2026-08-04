const express = require('express');
const router = express.Router();
const { getMe, updateUserProfile, getLeaderboard } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getMe);
router.put('/profile', protect, updateUserProfile);
router.get('/leaderboard', protect, getLeaderboard);

module.exports = router;
