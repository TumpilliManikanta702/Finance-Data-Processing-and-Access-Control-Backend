const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { userService } = require('../services');

const assignRole = catchAsync(async (req, res) => {
  const user = await userService.assignRole(req.params.userId, req.body.role);
  res.send(user);
});

const setStatus = catchAsync(async (req, res) => {
  const user = await userService.setUserStatus(req.params.userId, req.body.isActive);
  res.send(user);
});

module.exports = {
  assignRole,
  setStatus,
};
