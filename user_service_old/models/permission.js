// // models/permission.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../database/config');
// const Role = require('./role');

// const Permission = sequelize.define('Permission', {
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         unique: true
//     },
//     description: {
//         type: DataTypes.STRING,
//         allowNull: true
//     },
//     createdAt: {
//         type: DataTypes.DATE,
//         allowNull: false,
//         defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
//     },
//     updatedAt: {
//         type: DataTypes.DATE,
//         allowNull: false,
//         defaultValue: DataTypes.NOW // Provide default value for updatedAt
//     }
// });

// module.exports = Permission;

// models/permission.js
// Permission.belongsToMany(Role, { through: 'RolePermission' });
// Permission.belongsToMany(Role, { through: 'RolePermission' });


class City extends Model {
    @Attribute(DataTypes.STRING)
    name;
  
    /** this association returns all restaurants */
    @HasMany(() => Restaurant, 'cityId')
    restaurants;
  
    /** this association only returns open restaurants */
    @HasMany(() => Restaurant, {
      foreignKey: 'cityId',
      scope: { status: 'open' },
    })
    openRestaurants;
  }
  
