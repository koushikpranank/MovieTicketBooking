// models/movie.model.js
module.exports = (sequelize, Sequelize) => {
  const Movie = sequelize.define(
    "item",
    {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
      },
      category: {
        type: Sequelize.STRING(100),
      },
      genre: {
        type: Sequelize.STRING(50),
      },
      duration: {
        type: Sequelize.INTEGER,
      },
      release_date: {
        type: Sequelize.DATEONLY,
      },
      image_url: {
        type: Sequelize.STRING(255),
      },
      price: {
        type: Sequelize.DECIMAL(10, 2),
      },
      quantity: {
        type: Sequelize.INTEGER,
        defaultValue: 500,
      },
      status: {
        type: Sequelize.ENUM("active", "inactive", "archived"),
        defaultValue: "active",
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      tableName: "items",
    }
  );

  return Movie;
};
