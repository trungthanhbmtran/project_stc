const { Model, DataTypes } = require('sequelize');

module.exports = class Street extends Model {
    static init(sequelize) {
        super.init(
            {
                code: {
                    type: DataTypes.STRING,
                    primaryKey: true,
                    allowNull: false,
                },
                name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                name_en: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                full_name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                full_name_en: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                code_name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                administrative_unit_id: {
                    type: DataTypes.INTEGER,
                    allowNull: false,
                },
                ward_code: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
            },
            {
                sequelize,
                modelName: 'streets',
            }
        );
    }
    // static associate(models) {
    //     this.hasMany(models.employee, {
    //         foreignKey: 'departmentId', // Khóa ngoại tham chiếu ID của bộ phận
    //     });
    //     this.hasMany(models.jobTitle, {
    //         foreignKey: 'departmentId',
    //     });    
    // }
};
