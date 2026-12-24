const { body, param } = require('express-validator');
const { LEVELS, STATUSES } = require('../models/Task');
const rules = (isUpdate) => {
  const field = (name) => (isUpdate ? body(name).optional() : body(name));
  return [
    field('title').isString().trim().notEmpty().withMessage('Title is required'),
    field('dueDate').isISO8601().withMessage('A valid due date is required'),
    body(['priority', 'importance']).optional().isIn(LEVELS).withMessage('Use low, medium or high'),
    body('status').optional().isIn(STATUSES).withMessage('Invalid status'),
    body('estimatedDuration').optional().isFloat({ min: 0.25, max: 100 }).withMessage('Duration must be 0.25 to 100 hours'),
    body('subtasks').optional().isArray().withMessage('Subtasks must be a list'),
  ];
};
exports.id = param('id').isMongoId().withMessage('Invalid task id');
exports.create = rules(false);
exports.update = rules(true);
exports.status = body('status').isIn(STATUSES).withMessage('Invalid status');
