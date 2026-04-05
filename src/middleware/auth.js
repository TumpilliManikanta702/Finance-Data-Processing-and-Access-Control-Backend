const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');
const { User } = require('../models/user.model');
const config = require('../config/config');
const catchAsync = require('../utils/catchAsync');

const auth = catchAsync(async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new ApiError(401, 'Please authenticate'));
  }

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    const user = await User.findById(decoded.sub);
    if (!user || (!user.isActive)) {
      return next(new ApiError(401, 'User not found or deactivated'));
    }
    req.user = user;
    next();
  } catch (error) {
    return next(new ApiError(401, 'Please authenticate'));
  }
});

module.exports = auth;
