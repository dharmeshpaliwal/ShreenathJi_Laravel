const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./usermodel");

const Note = sequelize.define("Note", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false }
}, { timestamps: true });


Note.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Note, { foreignKey: "userId" });

module.exports = Note;
