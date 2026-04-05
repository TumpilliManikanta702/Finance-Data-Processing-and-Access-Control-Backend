const Record = require('../models/record.model');
const ApiError = require('../utils/ApiError');

const createRecord = async (recordBody, userId) => {
  return Record.create({ ...recordBody, createdBy: userId });
};

const queryRecords = async (filter, options) => {
  const { sortBy, limit = 10, page = 1 } = options;
  const skip = (page - 1) * limit;

  const sort = {};
  if (sortBy) {
    const parts = sortBy.split(':');
    sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
  } else {
    sort.date = -1; // Default descending date
  }

  const queryFilter = { isDeleted: false };
  if (filter.type) queryFilter.type = filter.type;
  if (filter.category) queryFilter.category = filter.category;
  if (filter.search) {
    queryFilter.$or = [
      { category: { $regex: filter.search, $options: 'i' } },
      { description: { $regex: filter.search, $options: 'i' } },
    ];
  }
  if (filter.startDate || filter.endDate) {
    queryFilter.date = {};
    if (filter.startDate) queryFilter.date.$gte = new Date(filter.startDate);
    if (filter.endDate) queryFilter.date.$lte = new Date(filter.endDate);
  }

  // Regular user can only see their own. This assumes the controller passes createdBy in filter if not an admin.
  // Actually, to make it standard Admin can see all, Viewer/Analyst can see only theirs? Or maybe company-wide?
  // Let's assume company-wide for a dashboard, or if you want it tenant-based, we use `createdBy`.
  // The requirement says "Dashboard Analytics", usually that's company data, but we can filter by user if requested by controller.

  const records = await Record.find(queryFilter)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .populate('createdBy', 'name email');

  const totalResults = await Record.countDocuments(queryFilter);
  const totalPages = Math.ceil(totalResults / limit);

  return {
    results: records,
    page,
    limit,
    totalPages,
    totalResults,
  };
};

const getRecordById = async (id) => {
  return Record.findById(id);
};

const updateRecordById = async (recordId, updateBody) => {
  const record = await getRecordById(recordId);
  if (!record) {
    throw new ApiError(404, 'Record not found');
  }
  Object.assign(record, updateBody);
  await record.save();
  return record;
};

const deleteRecordById = async (recordId) => {
  const record = await getRecordById(recordId);
  if (!record || record.isDeleted) {
    throw new ApiError(404, 'Record not found');
  }
  record.isDeleted = true;
  await record.save();
  return record;
};

module.exports = {
  createRecord,
  queryRecords,
  getRecordById,
  updateRecordById,
  deleteRecordById,
};
