const { Op, Model, DataTypes } = require('@sequelize/core');
const sequelize = require('../database/sequelize')

class User extends Model { }
User.init({
  id_nv :{
    type: DataTypes.INTEGER
  },
  administrativeUnit : {
    type : DataTypes.STRING
  }
}, { sequelize, modelName: 'User' });

class Role extends Model { }
Role.init({
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, { sequelize, modelName: 'Role' });

class Resource extends Model { }
Resource.init({
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, { sequelize, modelName: 'Resource' });

class Permission extends Model { }
Permission.init({
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, { sequelize, modelName: 'Permission' });


Role.hasMany(User, {
  foreignKey: 'roleId',
  as: 'users',
});
User.belongsTo(Role, {
  foreignKey: 'roleId',
  as: 'role',
});

Role.belongsToMany(Permission, {
  through: "RolePermissions",
  foreignKey: "roleId",
  otherKey: "permissionId",
  as: "permissions",
});
Permission.belongsToMany(Role, {
  through: "RolePermissions",
  foreignKey: "permissionId",
  otherKey: "roleId",
  as: "roles",
});

Resource.hasMany(Permission, {
  foreignKey: 'resourceId',
  as: 'permissions',
});
Permission.belongsTo(Resource, {
  foreignKey: 'resourceId',
  as: 'resource',
});


(async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection to the database has been established successfully.');

    // await sequelize.sync();
    await sequelize.sync(); // This will drop the table if it already exists

    // await sequelize.sync({ force: false,  alter: true}); // Use force: true with caution (drops existing tables)
    console.log('All models were synchronized successfully.');
  } catch (error) {
    console.error('Error connecting to the database or synchronizing models:', error);
    process.exit(1); // Exit the process on failure
  }
})();


module.exports = { User, Role, Resource, Permission };
