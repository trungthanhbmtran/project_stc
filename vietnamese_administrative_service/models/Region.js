const { Model, DataTypes } = require('sequelize');

module.exports = class Region extends Model {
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
            }, 
            {
            sequelize,
            modelName: 'administrative_regions',
            }
        );
    }
    static associate(models) {
        this.hasMany(models.provinces, {
            foreignKey: 'administrative_region_id', // Khóa ngoại tham chiếu ID của bộ phận
        });
      
    }
};
