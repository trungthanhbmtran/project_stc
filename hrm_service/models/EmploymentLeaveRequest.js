const { Model, DataTypes } = require('sequelize');

module.exports = class LeaveRequest extends Model {
  static init(sequelize) {
    super.init(
      {
        employeeId: DataTypes.INTEGER,
        startDate: DataTypes.DATE,
        endDate: DataTypes.DATE,
        reason: DataTypes.STRING,
        status: DataTypes.STRING
      },
      {
        sequelize,
        modelName: 'employmentLeaveRequests',
      }
    );
  }
  static associate(models) {
    this.belongsTo(models.employee, {
        foreignKey: 'employeeId',
        onDelete: 'CASCADE'
    });
}

  // static associate(models) {
  //     this.hasMany(models.Employee, {
  //         foreignKey: 'departmentId', // Khóa ngoại tham chiếu ID của bộ phận
  //         as: 'employees' // Bí danh cho danh sách nhân viên
  //     });    
  // }
};
