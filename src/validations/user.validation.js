const Joi = require('joi');
const { roles } = require('../models/user.model');

const createUser = {
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    password: Joi.string().required().min(8),
    name: Joi.string().required(),
    role: Joi.string().valid(...roles),
  }),
};

const assignRole = {
  params: Joi.object().keys({
    userId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  }),
  body: Joi.object().keys({
    role: Joi.string().valid(...roles).required(),
  }),
};

const setStatus = {
  params: Joi.object().keys({
    userId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  }),
  body: Joi.object().keys({
    isActive: Joi.boolean().required(),
  }),
};

module.exports = {
  createUser,
  assignRole,
  setStatus,
};
