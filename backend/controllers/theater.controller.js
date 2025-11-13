// controllers/theater.controller.js
const db = require("../models");
const Theater = db.Theater;

// @desc    Get all theaters
// @route   GET /api/theaters
// @access  Public
exports.getAllTheaters = async (req, res, next) => {
  try {
    const theaters = await Theater.findAll({
      order: [["name", "ASC"]],
    });

    res.json({
      success: true,
      data: theaters,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single theater
// @route   GET /api/theaters/:id
// @access  Public
exports.getTheaterById = async (req, res, next) => {
  try {
    const theater = await Theater.findByPk(req.params.id);

    if (!theater) {
      return res.status(404).json({
        success: false,
        message: "Theater not found",
      });
    }

    res.json({
      success: true,
      data: theater,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create theater
// @route   POST /api/theaters
// @access  Private (Admin)
exports.createTheater = async (req, res, next) => {
  try {
    const { name, location, total_seats } = req.body;

    const theater = await Theater.create({
      name,
      location,
      total_seats,
    });

    res.status(201).json({
      success: true,
      message: "Theater created successfully",
      data: theater,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update theater
// @route   PUT /api/theaters/:id
// @access  Private (Admin)
exports.updateTheater = async (req, res, next) => {
  try {
    const theater = await Theater.findByPk(req.params.id);

    if (!theater) {
      return res.status(404).json({
        success: false,
        message: "Theater not found",
      });
    }

    const { name, location, total_seats } = req.body;

    await theater.update({
      name: name || theater.name,
      location: location || theater.location,
      total_seats: total_seats || theater.total_seats,
    });

    res.json({
      success: true,
      message: "Theater updated successfully",
      data: theater,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete theater
// @route   DELETE /api/theaters/:id
// @access  Private (Admin)
exports.deleteTheater = async (req, res, next) => {
  try {
    const theater = await Theater.findByPk(req.params.id);

    if (!theater) {
      return res.status(404).json({
        success: false,
        message: "Theater not found",
      });
    }

    await theater.destroy();

    res.json({
      success: true,
      message: "Theater deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
