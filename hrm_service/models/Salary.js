const { Model, DataTypes } = require('sequelize');

module.exports = class Salary extends Model {
  static init(sequelize) {
    super.init(
      {
        basic: DataTypes.FLOAT,
        allowances: DataTypes.FLOAT,
      },
      {
        sequelize,
        modelName: 'salaries',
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
