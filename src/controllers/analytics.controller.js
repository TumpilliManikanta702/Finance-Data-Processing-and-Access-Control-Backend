const catchAsync = require('../utils/catchAsync');
const { analyticsService } = require('../services');

const getDashboardStats = catchAsync(async (req, res) => {
  const result = await analyticsService.getDashboardStats();
  res.send(result);
});

const getCategoryAggregations = catchAsync(async (req, res) => {
  const result = await analyticsService.getCategoryAggregations(req.query.type);
  res.send(result);
});

const getMonthlyTrends = catchAsync(async (req, res) => {
  const result = await analyticsService.getMonthlyTrends(req.query.year);
  res.send(result);
});

const getRecentTransactions = catchAsync(async (req, res) => {
  const result = await analyticsService.getRecentTransactions();
  res.send(result);
});

module.exports = {
  getDashboardStats,
  getCategoryAggregations,
  getMonthlyTrends,
  getRecentTransactions,
};
