// models/user.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database/config');
const Role = require('./role');

const User = sequelize.define('User', {
    id_nv: {
        type: DataTypes.STRING,
        allowNull: false
    },
    id_don_vi: {
        type: DataTypes.STRING,
        allowNull: false
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW // Provide default value for createdAt
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW // Provide default value for updatedAt
    }
});

module.exports = User;

// User.belongsToMany(Role, { through: 'UserRole' });


