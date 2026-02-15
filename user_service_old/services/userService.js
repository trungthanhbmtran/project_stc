// userService.js
// const { signAccessToken, signRefreshToken } = require('../helpers/jwt_services');
const { userValidate } = require('../helpers/validation');
// const User = require('../models/user');
// const Role = require('../models/role');
// const Permission = require('../models/permission');
const {User, Role, Resource, Permission} = require('../models/test');
const createError = require('http-errors')

// async function Login(call, callback) {
//   const {email, password } = call.request;
//   try {
//     // const { error } = userValidate(call.request)
//     // // console.log('error', error)
//     // if (error) {
//     //     throw createError(error.details.at(0).message)
//     // }
//     // const user = await _user.findOne({
//     //     where: {
//     //         UserName: email
//     //     }
//     // })
//     // // console.log('user',user)
//     // if (!(user)) {
//     //     throw createError.NotFound('User not registered');
//     // }
   
//     // const isValid = await _user.findOne({
//     //     where: {
//     //         Pass: password
//     //     }
//     // })
//     // if (!(isValid )) {
//     //     throw createError.Unauthorized();
//     // }

//     // // const accessToken =await signAccessToken(user.User_ID)
//     // // const refreshToken =await signRefreshToken(user.User_ID)
//     // const accessToken = await signAccessToken(user.id_nv)
//     // const refreshToken = await signRefreshToken(user.id_nv)

    
//     // // const roles = 

//     // // const permissions = 
//     console.log(`User created: ${email.username}`);
//     callback(null, { accessToken,refreshToken });
//   } catch (error) {
//     callback(error);
//   }
// }

// async function Refresh(call, callback) {
//   const {refreshToken } = call.request;
//   try {
//     const { error } = userValidate(req.body)
//     // console.log('error', error)
//     if (error) {
//         throw createError(error.details.at(0).message)
//     }
//     // const user = await User.findOne({email})
//     // const user = await _user.find
//     // const user = await MYSQL_GET(`SELECT * FROM hmr_users where UserName='${email}' and status=1`)
//     const user = await _user.findOne({
//         where: {
//             UserName: email
//         }
//     })
//     // console.log('user',user)
//     if (!(user)) {
//         throw createError.NotFound('User not registered');
//     }
//     // const isValid = await user.isCheckPassword(password)
//     // const isValid = await MYSQL_GET(`SELECT * FROM hmr_users where Pass='${password}'`)
//     const isValid = await _user.findOne({
//         where: {
//             Pass: password
//         }
//     })
//     // console.log('isValid',isValid)
//     // console.log('user.User_ID',user.User_ID)
//     if (!(isValid )) {
//         // console.log('check')
//         throw createError.Unauthorized();
//     }

//     // const accessToken =await signAccessToken(user.User_ID)
//     // const refreshToken =await signRefreshToken(user.User_ID)
//     const accessToken = await signAccessToken(user.id_nv)
//     const refreshToken = await signRefreshToken(user.id_nv)
//     console.log(`User created: ${user.username}`);
//     callback(null, { id: user.id, status: 'CREATED' });
//   } catch (error) {
//     callback(error);
//   }
// }

// async function Logout(call, callback) {
//   const { username, email, password } = call.request;
//   try {
//     const user = await _user.create({ username, email, password });
//     console.log(`User created: ${user.username}`);
//     callback(null, { id: user.id, status: 'CREATED' });
//   } catch (error) {
//     callback(error);
//   }
// }

// const test = User.getFullname()

// console.log('test',test)

async function createUser(call, callback) {
  const userData = call.request;
  try {
    const user = await User.create({
      username: userData.username,
      password: userData.password,
    });
    callback(null, user);
  } catch (error) {
    callback(error);
  }
}

async function assignRole(call, callback) {
  const { userId, roleId } = call.request;
  try {
    const user = await User.findByPk(userId);
    if (!user) {
      return callback(new Error('User not found'));
    }
    const role = await Role.findByPk(roleId);
    if (!role) {
      return callback(new Error('Role not found'));
    }
    await user.addRole(role);
    callback(null, user);
  } catch (error) {
    callback(error);
  }
}

async function checkPermission(call, callback) {
  const { userId, permissionName } = call.request;
  try {
    const user = await User.findByPk(userId, {
    });
    if (!user) {
      return callback(new Error('User not found'));
    }
    const permissions = user.Roles.flatMap(role => role.Permissions.map(permission => permission.name));
    const hasPermission = permissions.includes(permissionName);
    callback(null, { hasPermission });
  } catch (error) {
    callback(error);
  }
}

module.exports = { createUser,assignRole,checkPermission };
