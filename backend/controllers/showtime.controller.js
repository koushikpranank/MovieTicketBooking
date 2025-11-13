// controllers/showtime.controller.js
const db = require('../models');
const Showtime = db.Showtime;
const Movie = db.Movie;

// @desc    Get all showtimes
// @route   GET /api/showtimes
// @access  Public
exports.getAllShowtimes = async (req, res, next) => {
  try {
    const where = {};
    
    if (req.query.movie_id) where.item_id = req.query.movie_id;
    if (req.query.show_date) where.show_date = req.query.show_date;
    if (req.query.theater_name) where.theater_name = req.query.theater_name;

    const showtimes = await Showtime.findAll({
      where,
      include: [{
        model: Movie,
        as: 'movie',
        attributes: ['id', 'name', 'genre', 'duration', 'image_url']
      }],
      order: [['show_date', 'ASC'], ['show_time', 'ASC']]
    });

    res.json({
      success: true,
      data: showtimes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get showtimes by movie ID
// @route   GET /api/showtimes/movie/:movieId
// @access  Public
exports.getShowtimesByMovie = async (req, res, next) => {
  try {
    const showtimes = await Showtime.findAll({
      where: { 
        item_id: req.params.movieId,
        show_date: { [db.Sequelize.Op.gte]: new Date() }
      },
      order: [['show_date', 'ASC'], ['show_time', 'ASC']]
    });

    res.json({
      success: true,
      data: showtimes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single showtime
// @route   GET /api/showtimes/:id
// @access  Public
exports.getShowtimeById = async (req, res, next) => {
  try {
    const showtime = await Showtime.findByPk(req.params.id, {
      include: [{
        model: Movie,
        as: 'movie',
        attributes: ['id', 'name', 'genre', 'duration', 'image_url', 'description']
      }]
    });

    if (!showtime) {
      return res.status(404).json({
        success: false,
        message: 'Showtime not found'
      });
    }

    res.json({
      success: true,
      data: showtime
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create showtime
// @route   POST /api/showtimes
// @access  Private (Admin)
exports.createShowtime = async (req, res, next) => {
  try {
    const { 
      item_id, 
      show_date, 
      show_time, 
      theater_name, 
      seat_category,
      available_seats,
      total_seats,
      price_premium,
      price_standard
    } = req.body;

    const showtime = await Showtime.create({
      item_id,
      show_date,
      show_time,
      theater_name,
      seat_category,
      available_seats: available_seats || total_seats || 200,
      total_seats: total_seats || 200,
      price_premium,
      price_standard
    });

    res.status(201).json({
      success: true,
      message: 'Showtime created successfully',
      data: showtime
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update showtime
// @route   PUT /api/showtimes/:id
// @access  Private (Admin)
exports.updateShowtime = async (req, res, next) => {
  try {
    const showtime = await Showtime.findByPk(req.params.id);

    if (!showtime) {
      return res.status(404).json({
        success: false,
        message: 'Showtime not found'
      });
    }

    const { 
      show_date, 
      show_time, 
      theater_name, 
      seat_category,
      available_seats,
      total_seats,
      price_premium,
      price_standard
    } = req.body;

    await showtime.update({
      show_date: show_date || showtime.show_date,
      show_time: show_time || showtime.show_time,
      theater_name: theater_name || showtime.theater_name,
      seat_category: seat_category || showtime.seat_category,
      available_seats: available_seats !== undefined ? available_seats : showtime.available_seats,
      total_seats: total_seats || showtime.total_seats,
      price_premium: price_premium !== undefined ? price_premium : showtime.price_premium,
      price_standard: price_standard !== undefined ? price_standard : showtime.price_standard
    });

    res.json({
      success: true,
      message: 'Showtime updated successfully',
      data: showtime
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete showtime
// @route   DELETE /api/showtimes/:id
// @access  Private (Admin)
exports.deleteShowtime = async (req, res, next) => {
  try {
    const showtime = await Showtime.findByPk(req.params.id);

    if (!showtime) {
      return res.status(404).json({
        success: false,
        message: 'Showtime not found'
      });
    }

    await showtime.destroy();

    res.json({
      success: true,
      message: 'Showtime deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
