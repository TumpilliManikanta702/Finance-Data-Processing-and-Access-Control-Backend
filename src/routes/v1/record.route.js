const express = require('express');
const auth = require('../../middleware/auth');
const authorize = require('../../middleware/roles');
const validate = require('../../middleware/validate');
const recordValidation = require('../../validations/record.validation');
const { recordController } = require('../../controllers');

const router = express.Router();

router
  .route('/')
  .post(
    auth,
    authorize('Admin'),
    validate(recordValidation.createRecord),
    recordController.createRecord
  )
  .get(
    auth,
    authorize('Admin', 'Analyst'),
    validate(recordValidation.getRecords),
    recordController.getRecords
  );

router
  .route('/:recordId')
  .patch(
    auth,
    authorize('Admin'),
    validate(recordValidation.updateRecord),
    recordController.updateRecord
  )
  .delete(
    auth,
    authorize('Admin'),
    validate(recordValidation.deleteRecord),
    recordController.deleteRecord
  );

module.exports = router;
