const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { recordService } = require('../services');

const createRecord = catchAsync(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user.id);
  res.status(201).send(record);
});

const getRecords = catchAsync(async (req, res) => {
  const filter = {
    type: req.query.type,
    category: req.query.category,
    search: req.query.search,
    startDate: req.query.startDate,
    endDate: req.query.endDate,
  };
  const options = {
    sortBy: req.query.sortBy,
    limit: req.query.limit ? parseInt(req.query.limit, 10) : 10,
    page: req.query.page ? parseInt(req.query.page, 10) : 1,
  };
  const result = await recordService.queryRecords(filter, options);
  res.send(result);
});

const updateRecord = catchAsync(async (req, res) => {
  const record = await recordService.updateRecordById(req.params.recordId, req.body);
  res.send(record);
});

const deleteRecord = catchAsync(async (req, res) => {
  await recordService.deleteRecordById(req.params.recordId);
  res.status(204).send();
});

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
