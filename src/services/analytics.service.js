const mongoose = require('mongoose');
const Record = require('../models/record.model');

const getDashboardStats = async () => {
  const stats = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;

  stats.forEach((stat) => {
    if (stat._id === 'income') totalIncome = stat.total;
    if (stat._id === 'expense') totalExpenses = stat.total;
  });

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
  };
};

const getCategoryAggregations = async (type) => {
  const match = { isDeleted: false };
  if (type) match.type = type;
  
  return Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
      },
    },
    { $sort: { total: -1 } },
  ]);
};

const getMonthlyTrends = async (year) => {
  const dateQuery = { isDeleted: false };
  if (year) {
    dateQuery.date = {
      $gte: new Date(`${year}-01-01`),
      $lte: new Date(`${year}-12-31`),
    };
  }

  return Record.aggregate([
    { $match: dateQuery },
    {
      $group: {
        _id: { month: { $month: '$date' }, type: '$type' },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { '_id.month': 1 } },
  ]);
};

const getRecentTransactions = async () => {
  return Record.find({ isDeleted: false }).sort({ date: -1 }).limit(5).populate('createdBy', 'name');
};

module.exports = {
  getDashboardStats,
  getCategoryAggregations,
  getMonthlyTrends,
  getRecentTransactions,
};
