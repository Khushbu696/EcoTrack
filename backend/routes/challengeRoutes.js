const express = require('express');
const router = express.Router();
const { getChallenges, createChallenge, joinChallenge, leaveChallenge } = require('../controllers/challengeController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getChallenges).post(protect, createChallenge);
router.route('/:id/join').put(protect, joinChallenge);
router.route('/:id/leave').put(protect, leaveChallenge);

module.exports = router;
