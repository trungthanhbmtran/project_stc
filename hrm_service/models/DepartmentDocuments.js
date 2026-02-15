const { Model, DataTypes } = require('sequelize');

module.exports = class DepartmentDocuments extends Model {
    static init(sequelize) {
        super.init(
            {
                documentLink: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                name: {
                    type: DataTypes.STRING,
                    allowNull: false
                },
            },
            {
                sequelize,
                modelName: 'departmentDocuments'
            }
        );
    }
    static associate(models) {
        this.belongsTo(models.department, {
            foreignKey: 'id', // Khóa ngoại tham chiếu ID của bộ phận
        });
    }
};
