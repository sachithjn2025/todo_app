const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Todo = sequelize.define('Todo', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  due_date: { type: DataTypes.DATEONLY, allowNull: true },
  status: { type: DataTypes.ENUM('pending', 'completed'), defaultValue: 'pending' },
});

Todo.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Todo, { foreignKey: 'user_id' });

module.exports = Todo;