// models/role.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database/config');
const User = require('./user');
const Permission = require('./permission');

const Role = sequelize.define('Role', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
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

module.exports = Role;


// models/role.js
// Role.belongsToMany(User, { through: 'UserRole' });
// Role.belongsToMany(Permission, { through: 'RolePermission' });
