// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Attendance extends Model {
  static init(sequelize) {
    super.init(
      {
        checkIn: DataTypes.DATE,
        checkOut: DataTypes.DATE,
      }
      ,
      {
        sequelize,
        modelName: 'attendance',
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

