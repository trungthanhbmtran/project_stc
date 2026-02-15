const { DataTypes } = require('sequelize');
const sequelize = require('../database/config');

const Resource = sequelize.define('Resource', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // ... các thuộc tính khác của Resource
  });
  
module.exports = Resource;
