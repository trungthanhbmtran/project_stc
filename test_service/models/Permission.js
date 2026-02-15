// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Permission extends Model {
  static init(sequelize) {
    super.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
      }
      ,
      {
        sequelize,
        modelName: 'Permission',
      }
    );
  }

  // static associate(models) {
  //     this.belongsToMany(models.Role, {
  //         through: 'RolePermissions', // Junction table
  //     });    
  // }
};

