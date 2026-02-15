const { Model, DataTypes } = require('sequelize');

module.exports = class EmploymentContract extends Model {
    static init(sequelize) {
        super.init(
            {
                employeeId: DataTypes.INTEGER,
                startDate: DataTypes.DATE,
                endDate: DataTypes.DATE,
                position: DataTypes.STRING,
                salary: DataTypes.FLOAT,
                contractType: DataTypes.STRING
            }, { sequelize, modelName: 'employmentContracts' }
        );
    }

    static associate(models) {
        this.belongsTo(models.employee, {
            foreignKey: 'employeeId',
            onDelete: 'CASCADE'
        });
    }
};
