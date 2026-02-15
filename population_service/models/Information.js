// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Information extends Model {
  static init(sequelize) {
    super.init(
      {
        firstname: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        lastname: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        fullName: {
          type: DataTypes.VIRTUAL,
          get() {
            return `${this.firstname} ${this.lastname}`;
          },
          set(value) {
            throw new Error('Do not try to set the `fullName` value!');
          }
        },
        identitycard: {
          type: DataTypes.INTEGER,
          allowNull: false,
          unique: true, // Ensure unique
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        phone :{
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        birthdate :{
          type: DataTypes.DATE,
          allowNull: true,
        },
        provincecode :{
          type: DataTypes.STRING,
          allowNull: true,
        },
        districtcode :{
          type: DataTypes.STRING,
          allowNull: true,
        },
        wardcode :{
          type: DataTypes.STRING,
          allowNull: true,
        },
        streetcode :{
          type: DataTypes.STRING,
          allowNull: true,
        },
        hometown :{
          type: DataTypes.STRING,
          allowNull: true,
        },
        address :{
          type: DataTypes.STRING,
          allowNull: true,
        },
      }
      ,
      {
        sequelize,
        modelName: 'information',
      }
    );
  }
  static associate(models) {
    this.belongsToMany(models.information, {
      through: 'relationship',
      as: 'relatedPeople',
      foreignKey: 'personId',
      otherKey: 'relatedPersonId'
    });
  }

  // static associate(models) {
  //     this.hasMany(models.InformationFamily, {
  //         foreignKey: 'personId', // Khóa ngoại tham chiếu ID của bộ phận
  //         // as: 'employees' // Bí danh cho danh sách nhân viên
  //     });    
  // }
};

