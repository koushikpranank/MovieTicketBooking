// models/showtime.model.js
module.exports = (sequelize, Sequelize) => {
  const Showtime = sequelize.define('session', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    item_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    show_date: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    show_time: {
      type: Sequelize.TIME,
      allowNull: false
    },
    theater_name: {
      type: Sequelize.STRING(100)
    },
    seat_category: {
      type: Sequelize.STRING(50)
    },
    available_seats: {
      type: Sequelize.INTEGER,
      defaultValue: 200
    },
    total_seats: {
      type: Sequelize.INTEGER,
      defaultValue: 200
    },
    price_premium: {
      type: Sequelize.DECIMAL(8, 2)
    },
    price_standard: {
      type: Sequelize.DECIMAL(8, 2)
    }
  }, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    tableName: 'sessions'
  });

  return Showtime;
};
