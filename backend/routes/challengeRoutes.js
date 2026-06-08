const express = require('express');
const router = express.Router();
const { getChallenges, createChallenge, joinChallenge } = require('../controllers/challengeController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getChallenges).post(protect, createChallenge);
router.route('/:id/join').put(protect, joinChallenge);

module.exports = router;
