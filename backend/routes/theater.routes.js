// routes/theater.routes.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const theaterController = require('../controllers/theater.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validation.middleware');

const theaterValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Theater name is required')
    .isLength({ max: 100 })
    .withMessage('Theater name must not exceed 100 characters'),
  body('location')
    .optional()
    .trim(),
  body('total_seats')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Total seats must be a positive integer')
];

// Public routes
router.get('/', theaterController.getAllTheaters);
router.get('/:id', theaterController.getTheaterById);

// Protected routes (Admin only)
router.post('/', authMiddleware, theaterValidation, validate, theaterController.createTheater);
router.put('/:id', authMiddleware, theaterValidation, validate, theaterController.updateTheater);
router.delete('/:id', authMiddleware, theaterController.deleteTheater);

module.exports = router;
