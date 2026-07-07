const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/authMiddleware');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.get('/', protect, getTasks);

router.post(
  '/',
  protect,
  [
    body('title').trim().notEmpty().withMessage('Task title is required'),
    body('status')
      .optional()
      .isIn(['Pending', 'Completed'])
      .withMessage('Status must be Pending or Completed'),
  ],
  createTask
);

router.put(
  '/:id',
  protect,
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('status')
      .optional()
      .isIn(['Pending', 'Completed'])
      .withMessage('Status must be Pending or Completed'),
  ],
  updateTask
);

router.delete('/:id', protect, deleteTask);

module.exports = router;