// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Role extends Model {
  static init(sequelize) {
    super.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notNull: {
              msg: 'Name is required',
            },
            notEmpty: {
              msg: 'Name cannot be empty',
            },
          },
        },
        description: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
        },
      },
      {
        sequelize,
        modelName: 'Role',
        indexes: [
          {
            unique: true,
            fields: ['name'],
          },
        ],
      }
    );
  }

  static associate(models) {
    this.belongsToMany(models.User, { // Use belongsToMany for many-to-many
      through: 'UserRoles', 
      foreignKey: 'roleId',
      otherKey: 'userId',
    });
    // this.belongsToMany(models.Permission, {
    //   through: 'RolePermissions',
    // });
    this.belongsToMany(models.Permission, {
      through: 'RolePermissions', 
      foreignKey: 'roleId',
      otherKey: 'permissionId',
    });
    // this.belongsToMany(models.Menu, {
    //   through: 'RoleMenus',
    // });

    this.belongsToMany(models.Menu, {
      through: 'RoleMenus', 
      foreignKey: 'roleId',
      otherKey: 'menuId',
    });
  }
};

