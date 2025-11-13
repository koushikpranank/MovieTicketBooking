// models/theater.model.js
module.exports = (sequelize, Sequelize) => {
  const Theater = sequelize.define(
    "theater",
    {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      location: {
        type: Sequelize.STRING(200),
      },
      total_seats: {
        type: Sequelize.INTEGER,
        defaultValue: 200,
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Theater;
};
