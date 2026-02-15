// models/attendance.js
const { Model, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

class User extends Model {
  static init(sequelize) {
    super.init(
      {
        username: {
          type: DataTypes.STRING
        },
        password: {
          type: DataTypes.STRING
        },
        identitycard: {
          type: DataTypes.INTEGER,
          allowNull: true,
          unique: true, // Ensure unique
        },
        name: {
          type: DataTypes.STRING
        },
        administrativeUnitId: {
          type: DataTypes.INTEGER
        },
        administrativeUnit: {
          type: DataTypes.STRING
        },
        isActive: {
          type: DataTypes.BOOLEAN,
          defaultValue: true
        },
      }
      ,
      {
        sequelize,
        modelName: 'User',
        indexes: [
          {
            unique: true,
            fields: ['username']
          },
          {
            fields: ['identitycard']
          },
          {
            fields: ['administrativeUnitId']
          }
        ],
        hooks: {
          beforeSave: async (user, options) => {
            console.log("user", user);
            const roles = await user.getRoles({
              include: {
                model: Permission,  // Bao gồm cả permissions trong roles
                as: 'permissions'
              }
            });
            console.log("roles in after save", roles);
            const nestedData = {
              id: user.id,
              username: user.username,
              roles: roles.map(role => {
                return {
                  role_name: role.name,
                  permissions: role.permissions.map(permission => {
                    return {
                      permission_name: permission.name,
                      access_level: permission.access_level
                    };
                  })
                };
              })
            };
            console.log("nestedData", nestedData);
            await RabbitMQService.sendMessage('roles', nestedData);
          },
          // Hash password trước khi tạo mới User
          beforeCreate: async (user) => {
            if (user.password) {
              const hashedPassword = await bcrypt.hash(user.password, SALT_ROUNDS);
              user.password = hashedPassword;
            }
          },
          // Hash password trước khi cập nhật thông tin User
          beforeUpdate: async (user) => {
            // Chỉ hash nếu password được thay đổi
            if (user.changed('password')) {
              const hashedPassword = await bcrypt.hash(user.password, SALT_ROUNDS);
              user.password = hashedPassword;
            }
          },
        }
      }
    );
  }

  // static associate(models) {
  //   this.belongsTo(models.Role, {
  //     foreignKey: 'roleId', // Khóa ngoại tham chiếu ID của vai trò
  //   });
  // }

  static associate(models) {
    // Use `belongsToMany` to define a many-to-many relationship between User and Role.
    this.belongsToMany(models.Role, {
      through: 'UserRoles', // The name of the join table.
      foreignKey: 'userId', // The foreign key in the join table that references the User.
      otherKey: 'roleId', // The foreign key in the join table that references the Role.
    });
  }

  // async validPassword(password) {
  //   return await bcrypt.compare(password, this.password);
  // }
};

module.exports = User;

