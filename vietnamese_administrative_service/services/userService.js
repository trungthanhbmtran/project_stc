// // userService.js
// const { userValidate } = require('../helpers/validation');
// const employee = require('../models/employee');
// const createError = require('http-errors')


// async function createUser(call, callback) {
//   const userData = call.request;
//   try {
//     const user = await employee.create({
//       username: userData.username,
//       password: userData.password,
//     });
//     callback(null, user);
//   } catch (error) {
//     callback(error);
//   }
// }

// async function assignRole(call, callback) {
//   const { userId, roleId } = call.request;
//   try {
//     const user = await employee.findByPk(userId);
//     if (!user) {
//       return callback(new Error('User not found'));
//     }
//     if (!role) {
//       return callback(new Error('Role not found'));
//     }
//     await user.addRole(role);
//     callback(null, user);
//   } catch (error) {
//     callback(error);
//   }
// }

// async function checkPermission(call, callback) {
//   const { userId, permissionName } = call.request;
//   try {
//     const user = await User.findByPk(userId, {
//     });
//     if (!user) {
//       return callback(new Error('User not found'));
//     }
//     const permissions = user.Roles.flatMap(role => role.Permissions.map(permission => permission.name));
//     const hasPermission = permissions.includes(permissionName);
//     callback(null, { hasPermission });
//   } catch (error) {
//     callback(error);
//   }
// }

// module.exports = { createUser,assignRole,checkPermission };
