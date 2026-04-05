const mongoose = require('mongoose');
const Record = require('../../../src/models/record.model');

describe('Record Model', () => {
  describe('Record validation', () => {
    let newRecord;
    beforeEach(() => {
      newRecord = {
        amount: 100,
        type: 'income',
        category: 'Salary',
        date: new Date(),
        description: 'Monthly salary',
        createdBy: new mongoose.Types.ObjectId(),
      };
    });

    test('should correctly validate a valid record', async () => {
      await expect(new Record(newRecord).validate()).resolves.toBeUndefined();
    });

    test('should throw a validation error if amount is negative', async () => {
      newRecord.amount = -10;
      await expect(new Record(newRecord).validate()).rejects.toThrow();
    });

    test('should throw a validation error if type is invalid', async () => {
      newRecord.type = 'invalid';
      await expect(new Record(newRecord).validate()).rejects.toThrow();
    });

    test('should throw a validation error if category is missing', async () => {
      delete newRecord.category;
      await expect(new Record(newRecord).validate()).rejects.toThrow();
    });

    test('should throw a validation error if createdBy is missing', async () => {
      delete newRecord.createdBy;
      await expect(new Record(newRecord).validate()).rejects.toThrow();
    });
  });
});
