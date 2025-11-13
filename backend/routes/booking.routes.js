// routes/booking.routes.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const bookingController = require('../controllers/booking.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validation.middleware');

const bookingValidation = [
  body('session_id')
    .notEmpty()
    .withMessage('Session ID is required')
    .isInt()
    .withMessage('Session ID must be an integer'),
  body('seat_type')
    .notEmpty()
    .withMessage('Seat type is required')
    .isIn(['premium', 'standard'])
    .withMessage('Seat type must be premium or standard'),
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
  body('seats_booked')
    .optional()
    .trim()
];

// All routes require authentication
router.use(authMiddleware);

// User routes
router.get('/', bookingController.getUserBookings);
router.get('/:id', bookingController.getBookingById);
router.post('/', bookingValidation, validate, bookingController.createBooking);
router.put('/:id/cancel', bookingController.cancelBooking);

// Admin routes
router.get('/admin/all', bookingController.getAllBookings);

module.exports = router;
