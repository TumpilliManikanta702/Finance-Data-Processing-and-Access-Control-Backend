const express = require('express');
const auth = require('../../middleware/auth');
const authorize = require('../../middleware/roles');
const { analyticsController } = require('../../controllers');

const router = express.Router();

// Basic Dashboard data accessible by all roles (including Viewer)
router.get('/stats', auth, authorize('Admin', 'Analyst', 'Viewer'), analyticsController.getDashboardStats);
router.get('/recent', auth, authorize('Admin', 'Analyst', 'Viewer'), analyticsController.getRecentTransactions);

// Insights and detailed trends accessible by Analyst and Admin only
router.get('/categories', auth, authorize('Admin', 'Analyst'), analyticsController.getCategoryAggregations);
router.get('/trends', auth, authorize('Admin', 'Analyst'), analyticsController.getMonthlyTrends);

module.exports = router;
