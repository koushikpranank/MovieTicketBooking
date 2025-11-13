// controllers/movie.controller.js
const db = require("../models");
const Movie = db.Movie;
const User = db.User;

// @desc    Get all movies with pagination and filtering
// @route   GET /api/movies
// @access  Public
exports.getAllMovies = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const where = {};
    if (req.query.category) where.category = req.query.category;
    if (req.query.genre) where.genre = req.query.genre;
    if (req.query.status) where.status = req.query.status;

    const { count, rows } = await Movie.findAndCountAll({
      where,
      limit,
      offset,
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "email"],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    res.json({
      success: true,
      data: {
        movies: rows,
        pagination: {
          total: count,
          page,
          limit,
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single movie
// @route   GET /api/movies/:id
// @access  Public
exports.getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "email"],
        },
      ],
    });

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    res.json({
      success: true,
      data: movie,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new movie
// @route   POST /api/movies
// @access  Private (Admin)
exports.createMovie = async (req, res, next) => {
  try {
    const {
      name,
      description,
      category,
      genre,
      duration,
      release_date,
      image_url,
      price,
      quantity,
      status,
    } = req.body;

    const movie = await Movie.create({
      user_id: req.userId,
      name,
      description,
      category,
      genre,
      duration,
      release_date,
      image_url,
      price,
      quantity,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Movie created successfully",
      data: movie,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update movie
// @route   PUT /api/movies/:id
// @access  Private (Admin)
exports.updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    if (movie.user_id !== req.userId && req.userRole !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this movie",
      });
    }

    const {
      name,
      description,
      category,
      genre,
      duration,
      release_date,
      image_url,
      price,
      quantity,
      status,
    } = req.body;

    await movie.update({
      name: name || movie.name,
      description: description !== undefined ? description : movie.description,
      category: category || movie.category,
      genre: genre || movie.genre,
      duration: duration || movie.duration,
      release_date: release_date || movie.release_date,
      image_url: image_url || movie.image_url,
      price: price !== undefined ? price : movie.price,
      quantity: quantity !== undefined ? quantity : movie.quantity,
      status: status || movie.status,
    });

    res.json({
      success: true,
      message: "Movie updated successfully",
      data: movie,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete movie
// @route   DELETE /api/movies/:id
// @access  Private (Admin)
exports.deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    if (movie.user_id !== req.userId && req.userRole !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this movie",
      });
    }

    await movie.destroy();

    res.json({
      success: true,
      message: "Movie deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
