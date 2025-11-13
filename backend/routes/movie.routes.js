// routes/movie.routes.js
const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const movieController = require("../controllers/movie.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validation.middleware");

// Validation rules
const movieValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Movie name is required")
    .isLength({ max: 150 })
    .withMessage("Movie name must not exceed 150 characters"),
  body("description").optional().trim(),
  body("category")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Category must not exceed 100 characters"),
  body("genre")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Genre must not exceed 50 characters"),
  body("duration")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Duration must be a positive integer"),
  body("release_date")
    .optional()
    .isDate()
    .withMessage("Release date must be a valid date"),
  body("image_url").optional().trim(),
  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  body("quantity")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Quantity must be a non-negative integer"),
  body("status")
    .optional()
    .isIn(["active", "inactive", "archived"])
    .withMessage("Status must be active, inactive, or archived"),
];

// Public routes
router.get("/", movieController.getAllMovies);
router.get("/:id", movieController.getMovieById);

// Protected routes (require authentication)
router.post(
  "/",
  authMiddleware,
  movieValidation,
  validate,
  movieController.createMovie
);
router.put(
  "/:id",
  authMiddleware,
  movieValidation,
  validate,
  movieController.updateMovie
);
router.delete("/:id", authMiddleware, movieController.deleteMovie);

module.exports = router;
