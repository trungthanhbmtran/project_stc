// employeeController.js
const {employee,department,jobTitle} = require('../sequelize');
// const jwt = require('jsonwebtoken')
// const { getPaginatedData } = require('../utils/Paginated');
const { Op } = require('sequelize');
const { executeGRPCClientMethod } = require('../services/createGRPCClient');
// const rabbitmq = require('../services/rabbitmq');

const RabbitMQService = require('../services/rabbitmq');


const rabbitmq = new RabbitMQService('employees');

async function InsertPopulation(newPerson) {
  return executeGRPCClientMethod('population', 'InformationService', 'population_service:50054', 'InsertPerson', { newPerson });
}

async function getPopulation(data) {
  return executeGRPCClientMethod('population', 'InformationService', 'population_service:50054', 'GetPerson', data);
}
async function Authenzation(token) {
  // console.log('data',data)
  return executeGRPCClientMethod('auth', 'AuthencationService', 'user_service:50053', 'ValidateToken', {token : token});
}



async function createEmployee(call, callback) {
  try {
    // const { identitycard, code_employee, address, phoneNumber, email } = call.request;
    // console.log('employee',call.request)
    console.log("metadata",call.metadata.get('authorization')[0])
    const { identitycard,phone,...rest } = call.request;
    // const _employee = await employee.create(call.request);
    const [_employee, created] = await employee.findOrCreate({
      where: { identitycard: identitycard },
      defaults: {
        identitycard : identitycard,
        phone : phone
      },
    });

    const _insertPopulation = await getPopulation(call.request)
    console.log("_insertPopulation",_insertPopulation)


    const response = {
      created: created,
      message: created ? 'Employee created successfully' : 'Employee already exists',
      person: _employee,
    };

    // await rabbitmq("employees").sendToQueue(type ="create",_employee.toJSON()); // Gửi thông điệp tới RabbitMQ

    rabbitmq.sendMessage(_employee.toJSON()); // Gửi thông điệp tới RabbitMQ

    // console.log("_employee",response)
    // const _insertPopulation = await InsertPopulation(call.request)

    // await sendMessageToQueue('person_updates', { newPerson: _employee.toJSON() }); // Gửi thông điệp tới RabbitMQ

    // console.log('_insertPopulation',_insertPopulation)
    callback(null, response);
  } catch (error) {
    console.error('Error creating employee:', error);
    callback(error);
  }
}


async function getInfoEmployee(call, callback) {
  try {
    const getmetadata = call.metadata

    console.log("test",getmetadata)
    const token = getmetadata.get('authorization')[0];
    console.log('token',token)

    // const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWRlbnRpdHljYXJkIjoyNDE0MDQyODEsInJvbGVzIjpbeyJpZCI6MSwibmFtZSI6IkFkbWluIiwiY3JlYXRlZEF0IjoiMjAyNC0wNC0yN1QxNjowMzo1MS4wMDBaIiwidXBkYXRlZEF0IjoiMjAyNC0wNC0yN1QxNjowMzo1MS4wMDBaIiwiVXNlclJvbGVzIjp7ImNyZWF0ZWRBdCI6IjIwMjQtMDUtMzBUMDY6Mzg6MDIuMDAwWiIsInVwZGF0ZWRBdCI6IjIwMjQtMDUtMzBUMDY6Mzg6MDIuMDAwWiIsInJvbGVJZCI6MSwidXNlcklkIjoxfX1dLCJpYXQiOjE3MTczMTQ1ODgsImV4cCI6MTcxNzkxOTM4OH0.zJyUbOLKpx-VAvtv6hnup2VwoAuH2hp4X1Wc5AyR_sM'
    const {is_valid,payload} = await Authenzation(token)

    // console.log('decodedToken', _auth)

    const {indentitycard} = payload
    // const { identitycard, code_employee, address, phoneNumber, email } = call.request;
    // console.log('employee',call.request)
 
    const response = await employee.findOne({
      where : indentitycard,
      include :[
        {model : department},
        {model : jobTitle}
      ],
      raw: true,
      nest : true
    });

    // const _insertPopulation = await getPopulation({indentitycard : indentitycard})

    console.log('response',response)
    
    callback(null, response);
  } catch (error) {
    console.error('Error creating employee:', error);
    callback(error);
  }
}

// async function GetEmployees(call, callback) {
//   try {
//     console.log('call.request',call.request)
//     const { search, page, pageSize, ...rest } = call.request

//     let condition = { ...rest };

//     if (search) {
//       const trimmedSearch = search.trim();
//       condition[Op.or] = [
//         { name : { [Op.like]: `%${trimmedSearch}%` } },
//       ];
//     }


//     const paginatedData = await getPaginatedData(employee,{
//       page,
//       pageSize,
//       where: condition,
//       include: [department, jobTitle] 
//     });

//     // console.log('paginatedData',paginatedData.data)

//     callback(null, paginatedData);
//   } catch (error) {
//     console.error('Error fetching employee:', error);
//     callback(error);
//   }
// }

// async function getEmployee(call, callback) {
//   try {
//     const { id } = call.request;
//     console.log('id',id)
//   //   const _employee = await employee.findByPk(Ưid,
//   //   //   {
//   //   //   include: [
//   //   //     {
//   //   //       model: department, // Include the Department model
//   //   //     },
//   //   //     {
//   //   //       model: jobTitle, // Include the JobTitle model
//   //   //     }
//   //   //   ]
//   //   // }
//   // );

//   //   const getDepartment = await _employee.getDepartment()
//   //   console.log('_employee',getDepartment)
//   //   const getJobtitle = await _employee.getJobTitle()
//   //   console.log('getJobtitle',getJobtitle)

//     const _employee = await employee.findByPk(id,{ 
//       include: [department, jobTitle],
//       raw: true,
//       nest: true
//     });

//     console.log('_employee',_employee)

//     if (!_employee) {
//       return callback(new Error('Employee not found'));
//     }
//     // console.log('_employee',_employee)
//     const informationperson =  await getPopulation(_employee.identitycard)

//     const response = {
//       ..._employee,
//       informationperson
//     };
//     console.log('respone',response)

//     callback(null, response);
//   } catch (error) {
//     console.error('Error fetching employee:', error);
//     callback(error);
//   }
// }



async function updateEmployee(call, callback) {
  try {
    // const { id, firstName, lastName, address, phoneNumber, email } = call.request;
    // const _employee = await employee.findByPk(id);
    // if (!_employee) {
    //   return callback(new Error('Employee not found'));
    // }
    // await _employee.update({
    //   firstName,
    //   lastName,
    //   address,
    //   phoneNumber,
    //   email
    // });
    // callback(null, _employee.toJSON());

    const { identitycard,...rest } = call.request;


    const [_employee, created] = await employee.findOrCreate({
      where: { identitycard: identitycard },
      defaults: rest ,
    });

    if (!created) {
      Object.assign(person, rest);
      await person.save();
    }

    const response = {
      created: created,
      message: created ? 'Person created successfully' : 'Person updated successfully',
      person: _employee,
    };

    rabbitmq.sendMessage(_employee.toJSON()); // Gửi thông điệp tới RabbitMQ

    // await rabbitmq("employees").sendToQueue(type ="create",_employee.toJSON()); // Gửi thông điệp tới RabbitMQ

    callback(null, response);
  } catch (error) {
    console.error('Error updating employee:', error);
    callback(error);
  }
}

async function deleteEmployee(call, callback) {
  try {
    const { id } = call.request;
    const _employee = await employee.findByPk(id);
    if (!employee) {
      return callback(new Error('Employee not found'));
    }
    await _employee.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting employee:', error);
    callback(error);
  }
}

module.exports = {
  createEmployee,
  getInfoEmployee,
  // getEmployee,
  // GetEmployees,
  updateEmployee,
  deleteEmployee
};
