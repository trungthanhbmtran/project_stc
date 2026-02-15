const { Model, DataTypes } = require('sequelize');
const RabbitMQService = require('../services/rabbitmq_service');
// const permissionQueue = new RabbitMQService('permissions');

 class Permission extends Model {
  static init(sequelize) {
    super.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        read: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        write: {  
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        create: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        delete: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        }
      }
      ,
      {
        sequelize,
        modelName: 'Permission',
        hooks: {
          afterSave: async (permission, options) => {
            // console.log('Permission saved:', permission.toJSON());
            try {
              RabbitMQService.sendMessage('permissions',permission.toJSON());
            } catch (err) {
              console.error('Error in Permission afterSave hook:', err);
            }
          },
          afterDestroy: async (permission, options) => {
            console.log('Permission deleted:', permission.toJSON());
            try {
              RabbitMQService.sendMessage('permissions',permission);
            } catch (err) {
              console.error('Error sending message to RabbitMQ:', err);
            }
          },
        }
      }
    );
  }

  static associate(models) {
    // Use `belongsToMany` to define a many-to-many relationship between User and Role.
    this.belongsToMany(models.Role, {
      through: 'RolePermissions', // The name of the join table.
      foreignKey: 'permissionId', // The foreign key in the join table that references the User.
      otherKey: 'roleId', // The foreign key in the join table that references the Role.
    });
  }

  // async validPassword(password) {
  //   return await bcrypt.compare(password, this.password);
  // }
};

module.exports = Permission;

