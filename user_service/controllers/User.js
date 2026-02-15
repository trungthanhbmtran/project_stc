// UserController.js
const { User, Role } = require('../sequelize');
const { getPaginatedData } = require('../utils/Paginated');
const { createGRPCClient } = require('../services/createGRPCClient');
const { Op } = require('sequelize');
const { executeGRPCClientMethod } = require('../services/createGRPCClient');
const RabbitMQService = require('../services/rabbitmq_service');



async function getEmployeeInfo(userId) {
  return new Promise((resolve, reject) => {
    const client = createGRPCClient('hrm', 'EmployeeService', 'hrm_service:50052');
    client.GetEmployee({ id: userId }, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response);
      }
    });
  });
}

async function InsertEmployees(newPerson) {
  return executeGRPCClientMethod('hrm', 'EmployeeService', 'hrm_service:50052', 'createEmployee',  newPerson );
}

async function createUser(call, callback) {
  try {
    // const { name, description } = call.request;
    console.log("call.request", call.request)

    const {employee,id,roleId,...rest } = call.request;

    // console.log("identitycard",call.request.employee.identitycard)

    const [_user, created] = await User.findOrCreate({
      where: { username:  rest.username },
      defaults: { ...rest ,identitycard : employee.identitycard},
    });

    if (roleId) { // Only if a role is provided
      const _role = await Role.findByPk(roleId);
      if (_role) {
        await _user.addRole(_role);
      } else {
        console.error('Role not found:', roleId);
      }
    }

    

    // const roles = await Promise.all(
    //   roleId.map(async roleName => {
    //     return await Role.findOrCreate({ where: { roleName } });
    //   })
    // );

    // await _user.addRoles(roles.map(role => role[0]));


    const response = {
      created: created,
      message: created ? 'User  successfully' : 'User already exists',
      data: _user
    };

    // console.log('response',response)

    const result = await InsertEmployees(employee)

    // console.log("result",result)
    RabbitMQService.sendMessage('user',_user); // Gửi thông điệp tới RabbitMQ

    // await rabbitmq("user").sendToQueue(type ="create",_user.toJSON()); // Gửi thông điệp tới RabbitMQ


    // await rabbitMQService.publishMessage('user', _user.toJSON());

    // rabbitMQService.publishMessage('user', _user.toJSON());

    // await rabbitmq("user").sendToQueue(type ="create",_user.toJSON()); // Gửi thông điệp tới RabbitMQ


    // const _User = await User.create(call.request);
    callback(null, response);
  } catch (error) {
    console.error('Error creating User:', error);
    callback(error);
  }
}

async function getUser(call, callback) {
  try {
    const { id } = call.request;
    const _User = await User.findByPk(id);
    if (!_User) {
      return callback(new Error('User not found'));
    }
    callback(null, _User.toJSON());
  } catch (error) {
    console.error('Error fetching User:', error);
    callback(error);
  }
}

async function GetUsers(call, callback) {
  try {
    console.log('call.request', call.request)
    const { search, page, pageSize, ...rest } = call.request
    // console.log("")

    // const 

    let condition = { ...rest };

    if (search) {
      const trimmedSearch = search.trim();
      condition[Op.or] = [
        { name: { [Op.like]: `%${trimmedSearch}%` } },
        { administrativeUnit: { [Op.like]: `%${trimmedSearch}%` } },
        { username: { [Op.like]: `%${trimmedSearch}%` } },
      ];
    }

    const paginatedData = await getPaginatedData(User,
      {
        page,
        pageSize,
        where: condition,
        include: [
          {
            model: Role,
            attributes: ['name','id'], // Chỉ lấy thuộc tính 'name' từ model 'Role'
          },
        ]
      });


    await Promise.all(
      paginatedData.data.map(async (user) => {
        try {
          // console.log('user',user.Role.id)
          const responeInfo = await getEmployeeInfo(user.employeeId);
          // console.log('responeInfo name',responeInfo.name)
          user.employeeId = responeInfo.id
          user.name = responeInfo.name
          user.administrativeunitid = responeInfo.department.id
          user.administrativeUnit = responeInfo.department.name
          user.Role = user.Role.name;
          // user.roleId = user.Role.id;
          // user.dataValues.name = name;
          // user.dataValues.Role = user.Role.name;
        } catch (err) {
          console.error('Failed to fetch employee info for user:', user.employeeId, err);
        }
      })
    );

    console.log('paginatedData',paginatedData.data)

    callback(null, paginatedData);
  } catch (error) {
    console.error('Error fetching User:', error);
    callback(error);
  }
}

async function updateUser(call, callback) {
  try {
    const { id, ...rest } = call.request;
    const _User = await User.findByPk(id);
    if (!_User) {
      return callback(new Error('User not found'));
    }
    await _User.update(rest);
    callback(null, _User.toJSON());
  } catch (error) {
    console.error('Error updating User:', error);
    callback(error);
  }
}

async function deleteUser(call, callback) {
  try {
    const { id } = call.request;
    // console.log('call.request',call.request)
    const _User = await User.findByPk(id);
    // console.log('_User',_User)
    if (!_User) {
      return callback(new Error('User not found'));
    }
    await _User.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting User:', error);
    callback(error);
  }
}

async function getJobTitlesByUser(call, callback) {
  try {
    // Find the User by ID
    const { id } = call.request;
    // console.log('id',id,models.User)
    // const _User = await User.findByPk(id);

    const _User = await User.findByPk(id, {
      include: {
        model: jobTitle,
        include: { // Nested include for deeper levels (optional)
          model: employee /* Your next associated model */,
          // ... further nested includes if needed
        },
      },
    });


    // if (!_User) {
    //   console.error('User not found');
    //   return callback(new Error('User not found'), null);
    // }

    // // console.log('UserWithDetails',_User.jobTitles)
    // // // const _employees = await _User.getEmployees();
    // const _jobtitle = await _User.getJobTitles();
    // const _employees = await _jobtitle.getEmployees();

    console.log('_employees', _User)

    // const result = {
    //   User : _User, 
    //   employees : _employees ,
    //   jobtitle : _jobtitle
    // }

    // // console.log('result',result)
    // // Call callback with job titles response
    callback(null, _User);
  } catch (error) {
    console.error('Error getting job titles by User:', error);
    callback(error, null); // Call callback with error
  }
}

module.exports = {
  createUser,
  getUser,
  GetUsers,
  getJobTitlesByUser,
  updateUser,
  deleteUser
};
