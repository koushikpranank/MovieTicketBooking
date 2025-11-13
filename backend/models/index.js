// models/index.js
const dbConfig = require("../config/db.config");
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  port: dbConfig.PORT,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool,
  logging: process.env.NODE_ENV === "development" ? console.log : false,
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require("./user.model")(sequelize, Sequelize);
db.Movie = require("./movie.model")(sequelize, Sequelize);
db.Theater = require("./theater.model")(sequelize, Sequelize);
db.Showtime = require("./showtime.model")(sequelize, Sequelize);
db.Booking = require("./booking.model")(sequelize, Sequelize);

// Define associations
// User - Movie (user creates movies)
db.User.hasMany(db.Movie, {
  foreignKey: "user_id",
  as: "movies",
});

db.Movie.belongsTo(db.User, {
  foreignKey: "user_id",
  as: "user",
});

// Movie - Showtime
db.Movie.hasMany(db.Showtime, {
  foreignKey: "item_id",
  as: "showtimes",
});

db.Showtime.belongsTo(db.Movie, {
  foreignKey: "item_id",
  as: "movie",
});

// Showtime - Booking
db.Showtime.hasMany(db.Booking, {
  foreignKey: "session_id",
  as: "bookings",
});

db.Booking.belongsTo(db.Showtime, {
  foreignKey: "session_id",
  as: "showtime",
});

// User - Booking
db.User.hasMany(db.Booking, {
  foreignKey: "user_id",
  as: "bookings",
});

db.Booking.belongsTo(db.User, {
  foreignKey: "user_id",
  as: "user",
});

module.exports = db;
