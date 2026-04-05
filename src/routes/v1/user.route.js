const express = require('express');
const auth = require('../../middleware/auth');
const authorize = require('../../middleware/roles');
const validate = require('../../middleware/validate');
const userValidation = require('../../validations/user.validation');
const { userController } = require('../../controllers');

const router = express.Router();

// Only admin can assign roles and activate/deactivate users
router.patch(
  '/:userId/role',
  auth,
  authorize('Admin'),
  validate(userValidation.assignRole),
  userController.assignRole
);

router.patch(
  '/:userId/status',
  auth,
  authorize('Admin'),
  validate(userValidation.setStatus),
  userController.setStatus
);

module.exports = router;
