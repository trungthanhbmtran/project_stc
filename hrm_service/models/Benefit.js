// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Benefit extends Model {
  static init(sequelize) {
    super.init(
      {
        type: DataTypes.STRING,
        description: DataTypes.STRING,
      },
      {
        sequelize,
        modelName: 'benefit',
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

