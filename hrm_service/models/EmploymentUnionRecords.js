const { Model, DataTypes } = require('sequelize');

module.exports = class EmploymentUnionRecord extends Model {
  static init(sequelize) {
      super.init(
          {
              employeeId: DataTypes.INTEGER,
              unionJoinDate: DataTypes.DATE,
              unionMembershipNumber: DataTypes.STRING,
              unionPosition: DataTypes.STRING,
              unionFee: DataTypes.FLOAT,
          }, { sequelize, modelName: 'employmentUnionRecords' }
      );
  }

  static associate(models) {
      this.belongsTo(models.employee, {
          foreignKey: 'employeeId',
          onDelete: 'CASCADE'
      });
  }
};