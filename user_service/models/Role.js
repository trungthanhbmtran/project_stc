const { Model, DataTypes } = require('sequelize');
const RabbitMQService = require('../services/rabbitmq_service');


class Role extends Model {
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
        hooks: {
          afterSave: async (role, options) => {
            console.log('Role saved:', role.toJSON());
            try {
              // const roleWithPermissions = await role.reload({
              //   include: [{ model: Permission, as: 'Permissions' }],
              //   nested : true,
              //   raw : true,
              // });

              let roleWithPermissions = role.getPermissions();
              console.log("roleWithPermissions",roleWithPermissions);
              RabbitMQService.sendMessage('roles',roleWithPermissions);
            } catch (err) {
              console.error('Error in afterSave hook:', err);
            }
          },
          afterDestroy: async (role, options) => {
            console.log('Role deleted:', role.toJSON());
            try {
              roleQueue.sendMessage(role.toJSON());
              console.log('Message sent to RabbitMQ:', role.toJSON());
            } catch (err) {
              console.error('Error sending message to RabbitMQ:', err);
            }
          },
        }
      }
    );
  }

  static associate(models) {
    this.belongsToMany(models.User, {
      through: 'UserRoles',
      foreignKey: 'roleId',
      otherKey: 'userId',
    });
    this.belongsToMany(models.Permission, {
      through: 'RolePermissions',
      foreignKey: 'roleId',
      otherKey: 'permissionId',
    });
    this.belongsToMany(models.Menu, {
      through: 'RoleMenus',
      foreignKey: 'roleId',
      otherKey: 'menuId',
    });
  }
}

module.exports = Role;
