const ApiError = require('../utils/ApiError');

const authorize = (...requiredRoles) => {
  return (req, res, next) => {
    if (!req.user || !requiredRoles.includes(req.user.role)) {
      return next(new ApiError(403, 'Forbidden: You do not have sufficient permissions'));
    }
    next();
  };
};

module.exports = authorize;
