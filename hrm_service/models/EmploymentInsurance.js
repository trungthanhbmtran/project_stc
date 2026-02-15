const { Model, DataTypes } = require('sequelize');

module.exports = class Insurance extends Model {
    static init(sequelize) {
        super.init(
            {
                employeeId: DataTypes.INTEGER,
                socialInsuranceNumber: DataTypes.STRING,
                healthInsuranceNumber: DataTypes.STRING,
                socialInsuranceStartDate: DataTypes.DATE,
                healthInsuranceStartDate: DataTypes.DATE,
                socialInsuranceAmount: DataTypes.FLOAT,
                healthInsuranceAmount: DataTypes.FLOAT,
            }, { sequelize, modelName: 'employmentInsurances' }
        );
    }

    static associate(models) {
        this.belongsTo(models.employee, {
            foreignKey: 'employeeId',
            onDelete: 'CASCADE'
        });
    }
};
