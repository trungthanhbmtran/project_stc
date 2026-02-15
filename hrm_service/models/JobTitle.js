const { Model, DataTypes } = require('sequelize');

module.exports = class JobTitle extends Model {
  static init(sequelize) {
    super.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true, // Ensures unique job titles
        },
        description: DataTypes.STRING,
        departmentId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          // references: {
          //   model: 'department',
          //   key: 'id',
          // },
        },
      },
      {
        sequelize,
        modelName: 'jobTitle'
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.department, { // Mỗi JobTitle thuộc về một Department
      foreignKey: 'departmentId'
    });
    this.hasMany(models.employee, {
      foreignKey: 'jobTitleId',
    });
  }
};

