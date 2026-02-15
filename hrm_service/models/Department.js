const { Model, DataTypes } = require('sequelize');

module.exports = class Department extends Model {
    static init(sequelize) {
        super.init(
            {
                name: {
                    type: DataTypes.STRING,
                    allowNull: false
                },
                lft: {
                    type: DataTypes.INTEGER,
                    allowNull: true
                },
                rgt: {
                    type: DataTypes.INTEGER,
                    allowNull: true
                },
                paths: {
                    type: DataTypes.STRING,
                    allowNull: true
                },
                description: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                registernumber: {
                    type: DataTypes.INTEGER,
                    allowNull: true,
                },
                incorporationdate: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                VAT: {
                    type: DataTypes.INTEGER,
                    allowNull: true,
                },
                phone: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                email: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                address: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                fax: {
                    type: DataTypes.INTEGER,
                    allowNull: true,
                },
                headoffice: {
                    type: DataTypes.INTEGER,
                    allowNull: true,
                },

            },
            {
                sequelize,
                modelName: 'department',
            }
        );
    }
    static associate(models) {
        this.hasMany(models.employee, {
            foreignKey: 'departmentId', // Khóa ngoại tham chiếu ID của bộ phận
        });
        this.hasMany(models.jobTitle, {
            foreignKey: 'departmentId',
        });
        this.hasMany(models.departmentDocuments, {
            foreignKey: 'departmentId'
        });
        this.hasMany(models.departmentHistories, {
            foreignKey: 'departmentId'
        });
    }
};
