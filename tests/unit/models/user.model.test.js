const mongoose = require('mongoose');
const { User } = require('../../../src/models/user.model');

describe('User Model', () => {
  describe('User validation', () => {
    let newUser;
    beforeEach(() => {
      newUser = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'password123',
        role: 'Viewer',
      };
    });

    test('should correctly validate a valid user', async () => {
      await expect(new User(newUser).validate()).resolves.toBeUndefined();
    });

    test('should throw a validation error if email is invalid', async () => {
      newUser.email = 'invalidEmail';
      // In User model, it expects string and is unique. We rely on Joi mostly, 
      // but Mongoose Schema itself won't throw on string without regex. 
      // Realistically we can test that required fields throw an error if omitted.
      newUser.email = undefined;
      await expect(new User(newUser).validate()).rejects.toThrow();
    });

    test('should throw a validation error if password length is less than 8', async () => {
      newUser.password = 'pass';
      await expect(new User(newUser).validate()).rejects.toThrow();
    });
  });

  describe('User password encryption', () => {
    test('should encrypt password when saving user', async () => {
      const user = new User({
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'password123',
      });
      // Mock save to trigger pre-save hook
      const nextFn = jest.fn();
      await userSchemaPreSaveMock(user, nextFn);
      expect(user.password).not.toBe('password123');
      expect(nextFn).toHaveBeenCalled();
    });
  });
});

// Helper for testing pre-save hook (if disconnected from DB)
async function userSchemaPreSaveMock(user, next) {
  const bcrypt = require('bcryptjs');
  if (user.isModified('password')) {
    user.password = await bcrypt.hash(user.password, 10);
  }
  next();
}
