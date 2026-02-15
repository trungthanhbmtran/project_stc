// UserController.js
const { signAccessToken, signRefreshToken, verifyRefreshToken,verifyAccessToken } = require('../helpers/jwt_services');
const { userValidate } = require('../helpers/validation');
const { User, Role,Menu } = require('../sequelize');
const createError = require('http-errors');
const { createGRPCClient } = require('../services/createGRPCClient');
const bcrypt = require('bcrypt');
const grpc = require('@grpc/grpc-js');

// const { CreateTree } = require('../utils/createTrees');

// const  {createGRPCClient } = require('../services/createGRPCClient');
// const { promisify } = require('util');


// function convertToHierarchy(nestedSetData, parentId = null) {
//   const hierarchy = [];
//   nestedSetData.forEach(item => {
//     if (item.parentId == parentId) {
//       const children = convertToHierarchy(nestedSetData, item.id);
//       if (children.length > 0) {
//         item.children = children;
//       }
//       hierarchy.push(item);
//     }
//   });
//   // console.log('hierarchy',hierarchy)
//   return hierarchy;
// }


// async function getEmployeeInfo(userId) {
//   return new Promise((resolve, reject) => {
//     const client = createGRPCClient('hrm', 'EmployeeService', 'hrm_service:50052');
//     client.CreateEmployee({ identitycard: userId }, (err, response) => {
//       if (err) {
//         reject(err);
//       } else {
//         resolve(response);
//       }
//     });
//   });
// }

async function Login(call, callback) {
  try {
    const { username, password } = call.request;
    const { error } = userValidate(call.request)
    // console.log('error', error)
    if (error) {
      throw createError(error.details.at(0).message)
    }
    const user = await User.findOne({
      where: {
        username: username
      },
      // include : [
      //   {model : Role,
      //     include : [
      //       {model : Menu }
      //     ]
      //   }
      // ],
      // raw : true,
      // nest : true
    })
    // console.log('user',user)
    if (!(user)) {
      throw createError.NotFound('User not registered');
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    // console.log('isValidPassword',isValidPassword)
    if (!(isValidPassword)) {
      // console.log('check')
      throw createError.Unauthorized();
    }

    const roles = await user.getRoles({raw : true,nest : true})

    console.log("roles", roles )

            
    const [accessToken, refreshToken,
      // employee
    ] = await Promise.all([
      signAccessToken(user.id,user.identitycard,roles),
      signRefreshToken(user.id,user.identitycard,roles),
      // getEmployeeInfo(user.identitycard)
    ]);


   
    callback(null, {
      accessToken,
      refreshToken,
      // roles : roles
      // name: name,
      // department: department.name,
      // jobtitle: jobTitle.name,
      // menuItems: hierarchyData,
    });
  } catch (error) {
    console.error('Error creating User:', error);
    callback(error);
  }
}


async function Logout(call, callback) {
  try {
    const { refreshToken } = call.request;
    if (!refreshToken) {
      throw createError.BadRequest()
    }
    // console.log('refreshToken in logout',refreshToken)
    const { id_nv } = await verifyRefreshToken(refreshToken)
    const result = await REDIS_DEL(id_nv.toString())
    callback(null, result);
  } catch (error) {
    console.error('Error creating User:', error);
    callback(error);
  }
}


async function Register(call, callback) {
  try {
    const { username, password } = call.request;

    callback(null, 1);
  } catch (error) {
    console.error('Error fetching User:', error);
    callback(error);
  }
}

async function refreshToken(call, callback) {
  try {
    const { refreshToken } = call.request;
    if (!refreshToken) throw createError.BadRequest()

    const { userId } = await verifyRefreshToken(refreshToken);
    const accessToken = await signAccessToken(userId)
    const refToken = await signRefreshToken(userId)

    if (!refToken) throw createError.BadRequest();
    callback(null, {
      accessToken,
      refreshToken: refToken
    });
  } catch (error) {
    console.error('Error fetching User:', error);
    callback(error);
  }
}

async function ValidateToken(call, callback) {
  try {
    const {token} = call.request
    console.log("ValidateToken",call.request)
    const result = await verifyAccessToken(token)
    console.log("result",result)    
    callback(null, { is_valid: true, payload: result });
  } catch (error) {
    callback({
      code: grpc.status.UNAUTHENTICATED,
      message: 'Invalid token'
    });
  }
}

module.exports = {
  Login,
  ValidateToken,
  Logout,
  Register,
  refreshToken
};
