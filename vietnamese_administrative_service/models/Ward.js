const { Model, DataTypes } = require('sequelize');

module.exports = class Ward extends Model {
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
                district_code: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                administrative_unit_id: {
                    type: DataTypes.INTEGER,
                    allowNull: false,
                },
            },
            {
                sequelize,
                modelName: 'wards',
            }
        );
    }
    static associate(models) {
        this.hasMany(models.administrative_units, {
            foreignKey: 'administrative_unit_id', // Khóa ngoại tham chiếu ID của bộ phận
        });
        // this.hasMany(models.wards, {
        //     foreignKey: 'district_code',
        // });    
    }
};
