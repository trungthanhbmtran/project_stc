const { Model, DataTypes } = require('sequelize');

module.exports = class Employee extends Model {
    static init(sequelize) {
        super.init(
          {
            identitycard: {
              type: DataTypes.INTEGER,
              allowNull: true,
              unique: true, // Ensure unique
            },
            phone: DataTypes.STRING,
            employeeId : {
               type : DataTypes.INTEGER,
            },
            avatar : {
              type : DataTypes.STRING,
              allowNull : true
            },
            departmentId: {
              type: DataTypes.INTEGER,
              allowNull: true,
              // references: {
              //   model: 'department',
              //   key: 'id',
              // },
            },
            jobTitleId: {
              type: DataTypes.INTEGER,
              allowNull: true,
              // references: {
              //   model: 'jobTitle',
              //   key: 'id',
              // },
            }
          }, { 
            sequelize, 
            modelName: 'employee',
            hooks: {
              beforeCreate: async (employee, options) => {
                const lastEmployee = await Employee.findOne({
                  order: [['employeeId', 'DESC']]
                });
                employee.employeeId = lastEmployee ? lastEmployee.employeeId + 1 : 101;
              }
          } }
        );
    }
    static associate(models) {
      this.belongsTo(models.department, {
          foreignKey: 'departmentId', // Khóa ngoại tham chiếu ID của bộ phận
      });
      this.belongsTo(models.jobTitle, {
          foreignKey: 'jobTitleId',
      });
      this.hasMany(models.employmentContracts, {
        foreignKey: 'id',
      });        
  }

};
