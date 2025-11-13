// routes/showtime.routes.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const showtimeController = require('../controllers/showtime.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validation.middleware');

const showtimeValidation = [
  body('item_id')
    .notEmpty()
    .withMessage('Movie ID is required')
    .isInt()
    .withMessage('Movie ID must be an integer'),
  body('show_date')
    .notEmpty()
    .withMessage('Show date is required')
    .isDate()
    .withMessage('Show date must be a valid date'),
  body('show_time')
    .notEmpty()
    .withMessage('Show time is required'),
  body('theater_name')
    .optional()
    .trim(),
  body('price_premium')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Premium price must be a positive number'),
  body('price_standard')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Standard price must be a positive number')
];

// Public routes
router.get('/', showtimeController.getAllShowtimes);
router.get('/movie/:movieId', showtimeController.getShowtimesByMovie);
router.get('/:id', showtimeController.getShowtimeById);

// Protected routes (Admin only)
router.post('/', authMiddleware, showtimeValidation, validate, showtimeController.createShowtime);
router.put('/:id', authMiddleware, showtimeValidation, validate, showtimeController.updateShowtime);
router.delete('/:id', authMiddleware, showtimeController.deleteShowtime);

module.exports = router;
