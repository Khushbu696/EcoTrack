const Goal = require('../models/Goal');
const User = require('../models/User');

// @desc    Get user analytics
// @route   GET /api/analytics
// @access  Private
const getAnalytics = async (req, res, next) => {
  try {
    const goals = await Goal.find({ userId: req.user.id });
    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const totalGoals = goals.length;
    const completedGoals = goals.filter((g) => g.progress >= g.target).length;
    const activeGoals = totalGoals - completedGoals;

    // Sum up category-specific progress
    const wasteProgress = goals.filter(g => g.category === 'waste').reduce((acc, g) => acc + g.progress, 0);
    const energyProgress = goals.filter(g => g.category === 'energy').reduce((acc, g) => acc + g.progress, 0);
    const waterProgress = goals.filter(g => g.category === 'water').reduce((acc, g) => acc + g.progress, 0);
    const transportProgress = goals.filter(g => g.category === 'transport').reduce((acc, g) => acc + g.progress, 0);
    const foodProgress = goals.filter(g => g.category === 'food').reduce((acc, g) => acc + g.progress, 0);
    const natureProgress = goals.filter(g => g.category === 'nature').reduce((acc, g) => acc + g.progress, 0);

    const totalCategoryProgress = wasteProgress + energyProgress + waterProgress + transportProgress + foodProgress + natureProgress || 1;

    // Category Breakdown Percentages (or defaults if no progress yet)
    const categoryBreakdown = [
      { 
        name: 'Waste', 
        value: totalCategoryProgress > 1 ? Math.round((wasteProgress / totalCategoryProgress) * 100) : 25, 
        color: '#2E7D32' 
      },
      { 
        name: 'Energy', 
        value: totalCategoryProgress > 1 ? Math.round((energyProgress / totalCategoryProgress) * 100) : 25, 
        color: '#4FC3F7' 
      },
      { 
        name: 'Water', 
        value: totalCategoryProgress > 1 ? Math.round((waterProgress / totalCategoryProgress) * 100) : 20, 
        color: '#81C784' 
      },
      { 
        name: 'Transport', 
        value: totalCategoryProgress > 1 ? Math.round((transportProgress / totalCategoryProgress) * 100) : 15, 
        color: '#FFB74D' 
      },
      { 
        name: 'Food', 
        value: totalCategoryProgress > 1 ? Math.round((foodProgress / totalCategoryProgress) * 100) : 15, 
        color: '#CE93D8' 
      },
    ];

    // Dynamic Impact Stats
    const impactStats = {
      treesEquivalent: Math.max(1, Math.floor(user.carbonSaved / 5)) || Math.max(1, Math.floor(user.points / 150)),
      waterSavedLiters: Math.max(50, waterProgress * 10) || Math.floor(user.points * 0.8) || 50,
      plasticAvoided: Number((Math.max(1, wasteProgress * 0.2) || (user.points * 0.01)).toFixed(1)),
      mealsPlantBased: Math.max(2, foodProgress) || Math.floor(user.points * 0.05) || 2,
    };

    // Monthly progress history generator
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonthIdx = new Date().getMonth();
    const monthlyProgress = [];

    // Generate last 5 months leading up to current
    for (let i = Math.max(0, currentMonthIdx - 4); i <= currentMonthIdx; i++) {
      const isCurrent = i === currentMonthIdx;
      // Growth factor: simulate historical progression
      const factor = isCurrent ? 1 : 0.3 + (i - Math.max(0, currentMonthIdx - 4)) * 0.15;
      monthlyProgress.push({
        month: months[i],
        points: Math.round(user.points * factor),
        carbon: Number((user.carbonSaved * factor).toFixed(1)),
        goals: Math.round(completedGoals * factor),
      });
    }

    res.status(200).json({
      success: true,
      message: 'Analytics retrieved',
      data: {
        totalGoals,
        completedGoals,
        activeGoals,
        ecoPoints: user.points,
        carbonSaved: `${user.carbonSaved} kg CO2`,
        categoryBreakdown,
        impactStats,
        monthlyProgress,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAnalytics,
};
