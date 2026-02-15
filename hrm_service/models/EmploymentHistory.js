const { Model, DataTypes } = require('sequelize');

module.exports = class EmploymentHistory extends Model {
    static init(sequelize) {
        super.init(
          {
            startDate: DataTypes.DATE,
            endDate: DataTypes.DATE,
            jobTitle: DataTypes.STRING,
          }, 
            {
            sequelize,
            modelName: 'employmentHistory',
            }
        );
    }

    static associate(models) {
      this.belongsTo(models.employee, {
          foreignKey: 'employeeId',
          onDelete: 'CASCADE'
      });
  }
};
