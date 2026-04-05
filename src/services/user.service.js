const { User } = require('../models/user.model');
const ApiError = require('../utils/ApiError');

const createUser = async (userBody) => {
  if (await User.isEmailTaken(userBody.email)) {
    throw new ApiError(400, 'Email already taken');
  }
  return User.create(userBody);
};

const getUserById = async (id) => {
  return User.findById(id);
};

const assignRole = async (userId, role) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  user.role = role;
  await user.save();
  return user;
};

const setUserStatus = async (userId, isActive) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  user.isActive = isActive;
  await user.save();
  return user;
};

module.exports = {
  createUser,
  getUserById,
  assignRole,
  setUserStatus,
};
