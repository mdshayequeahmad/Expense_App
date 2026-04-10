const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "testdb",
  "root",
  "mysql123",
  {
    host: "localhost",
    dialect: "mysql"
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL Connected...");
  } catch (error) {
    console.error("DB connection error:", error);
  }
};

module.exports = { sequelize, connectDB };