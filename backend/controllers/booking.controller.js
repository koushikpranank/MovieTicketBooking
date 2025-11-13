// controllers/booking.controller.js
const db = require('../models');
const Booking = db.Booking;
const Showtime = db.Showtime;
const Movie = db.Movie;

// Generate unique booking number
const generateBookingNumber = () => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 7);
  return `BK${timestamp}${random}`.toUpperCase();
};

// @desc    Get all bookings for logged-in user
// @route   GET /api/bookings
// @access  Private
exports.getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      where: { user_id: req.userId },
      include: [{
        model: Showtime,
        as: 'showtime',
        include: [{
          model: Movie,
          as: 'movie',
          attributes: ['id', 'name', 'genre', 'duration', 'image_url']
        }]
      }],
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      where: { 
        id: req.params.id,
        user_id: req.userId 
      },
      include: [{
        model: Showtime,
        as: 'showtime',
        include: [{
          model: Movie,
          as: 'movie'
        }]
      }]
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  const transaction = await db.sequelize.transaction();
  
  try {
    const { 
      session_id, 
      seats_booked, 
      seat_type, 
      quantity 
    } = req.body;

    // Get showtime details
    const showtime = await Showtime.findByPk(session_id, { transaction });

    if (!showtime) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'Showtime not found'
      });
    }

    // Check seat availability
    if (showtime.available_seats < quantity) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Not enough seats available'
      });
    }

    // Calculate price
    const pricePerSeat = seat_type === 'premium' ? showtime.price_premium : showtime.price_standard;
    const totalPrice = pricePerSeat * quantity;

    // Create booking
    const booking = await Booking.create({
      user_id: req.userId,
      session_id,
      booking_number: generateBookingNumber(),
      seats_booked,
      seat_type,
      price: totalPrice,
      quantity,
      status: 'confirmed',
      payment_status: 'completed'
    }, { transaction });

    // Update available seats
    await showtime.update({
      available_seats: showtime.available_seats - quantity
    }, { transaction });

    await transaction.commit();

    // Fetch complete booking with relations
    const completeBooking = await Booking.findByPk(booking.id, {
      include: [{
        model: Showtime,
        as: 'showtime',
        include: [{
          model: Movie,
          as: 'movie'
        }]
      }]
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: completeBooking
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
  const transaction = await db.sequelize.transaction();
  
  try {
    const booking = await Booking.findOne({
      where: { 
        id: req.params.id,
        user_id: req.userId 
      },
      include: [{ model: Showtime, as: 'showtime' }],
      transaction
    });

    if (!booking) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.status === 'cancelled') {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Booking already cancelled'
      });
    }

    // Update booking status
    await booking.update({
      status: 'cancelled'
    }, { transaction });

    // Restore available seats
    await booking.showtime.update({
      available_seats: booking.showtime.available_seats + booking.quantity
    }, { transaction });

    await transaction.commit();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings/admin/all
// @access  Private (Admin)
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        {
          model: Showtime,
          as: 'showtime',
          include: [{
            model: Movie,
            as: 'movie'
          }]
        },
        {
          model: db.User,
          as: 'user',
          attributes: ['id', 'username', 'email']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};
