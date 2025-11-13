// models/booking.model.js
module.exports = (sequelize, Sequelize) => {
  const Booking = sequelize.define('booking', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    session_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    booking_number: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    seats_booked: {
      type: Sequelize.STRING(255)
    },
    seat_type: {
      type: Sequelize.ENUM('premium', 'standard')
    },
    price: {
      type: Sequelize.DECIMAL(10, 2)
    },
    quantity: {
      type: Sequelize.INTEGER
    },
    status: {
      type: Sequelize.ENUM('confirmed', 'cancelled', 'completed'),
      defaultValue: 'confirmed'
    },
    payment_status: {
      type: Sequelize.ENUM('pending', 'completed', 'failed'),
      defaultValue: 'pending'
    }
  }, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return Booking;
};
