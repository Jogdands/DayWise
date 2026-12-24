const { body } = require('express-validator');
const email = body('email').isEmail().withMessage('Enter a valid email').toLowerCase();
exports.register = [
  body('name').isString().trim().notEmpty().withMessage('Name is required'),
  email,
  body('password').isString().isLength({ min: 8, max: 72 }).withMessage('Password must be 8 to 72 characters'),
];
exports.login = [email, body('password').isString().notEmpty().withMessage('Password is required')];
exports.profile = [
  body('name').optional().isString().trim().notEmpty().withMessage('Name cannot be empty'),
  body('availableHoursPerDay').optional().isFloat({ min: 1, max: 24 }).withMessage('Hours must be 1 to 24'),
];
