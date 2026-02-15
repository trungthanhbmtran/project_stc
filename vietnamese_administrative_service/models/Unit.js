const { Model, DataTypes } = require('sequelize');

module.exports = class Unit extends Model {
    static init(sequelize) {
        super.init(
            {
                name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                  },
                  name_en: {
                    type: DataTypes.STRING,
                    allowNull: false,
                  },
                  code_name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                  },
                  code_name_en: {
                    type: DataTypes.STRING,
                    allowNull: false,
                  },
                  administrative_region_id: {
                    type: DataTypes.INTEGER,
                    allowNull: false,
                  },
            }, 
            {
            sequelize,
            modelName: 'administrative_units',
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
