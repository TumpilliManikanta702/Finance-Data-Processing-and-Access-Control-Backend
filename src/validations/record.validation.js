const Joi = require('joi');

const createRecord = {
  body: Joi.object().keys({
    amount: Joi.number().required().min(0),
    type: Joi.string().required().valid('income', 'expense'),
    category: Joi.string().required(),
    date: Joi.date(),
    description: Joi.string().allow(''),
  }),
};

const getRecords = {
  query: Joi.object().keys({
    type: Joi.string().valid('income', 'expense'),
    category: Joi.string(),
    search: Joi.string(),
    startDate: Joi.date(),
    endDate: Joi.date(),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const updateRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  }),
  body: Joi.object()
    .keys({
      amount: Joi.number().min(0),
      type: Joi.string().valid('income', 'expense'),
      category: Joi.string(),
      date: Joi.date(),
      description: Joi.string().allow(''),
    })
    .min(1),
};

const deleteRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
  }),
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
