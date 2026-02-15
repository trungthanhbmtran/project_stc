// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Resource extends Model {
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
        modelName: 'Resource',
      }
    );
  }

  // static associate(models) {
  //     this.hasMany(models.Employee, {
  //         foreignKey: 'departmentId', // Khóa ngoại tham chiếu ID của bộ phận
  //         as: 'employees' // Bí danh cho danh sách nhân viên
  //     });    
  // }
};

