// departmentController.js
const { Op, literal } = require('sequelize');
const { department, jobTitle, employee, departmentHistories,departmentDocuments } = require('../sequelize');
// const test = require('../sequelize');
const { getPaginatedData } = require('../utils/Paginated');
const fs = require('fs');
const util = require('util');
const { CreateTree } = require('../utils/createTrees');
// const rabbitmq = require('../services/rabbitmq');

const writeFileAsync = util.promisify(fs.writeFile);


const RabbitMQService = require('../services/rabbitmq');


const rabbitmq = new RabbitMQService('departments');

// const buildTree = (nodes) => {
//   const root = { id: null, name: 'Root', children: [], rgt: Infinity }; // Set rgt to Infinity for the root
//   const stack = [root];

//   nodes.forEach(node => {
//     while (stack[stack.length - 1].rgt < node.rgt) {
//       stack.pop();
//     }
//     const newNode = { id: node.id, name: node.name, children: [], rgt: node.rgt };
//     stack[stack.length - 1].children.push(newNode);
//     stack.push(newNode);
//   });

//   return root.children;
// };

// async function GetDepartment(call, callback) {
//   try {
//     const { name, description } = call.request;
//     const _department = await department.create({
//       name,
//       description
//     });
//     callback(null, _department.toJSON());
//   } catch (error) {
//     console.error('Error creating department:', error);
//     callback(error);
//   }
// }

async function getDepartment(call, callback) {
  try {
    const { id } = call.request;
    // console.log('test',test)
    // const _department = await department.findByPk(id, {
    //   include: [
    //     { model: department_history },
    //     { model: jobTitle }
    // ]

    const _department = await department.findByPk(id, {
      include: [
        { model: departmentHistories},
        { model: departmentDocuments},
        { 
          model: jobTitle, 
          include : 
          [
            {model: employee }
          ] 
        }
    ]
    });
    console.log('_department',_department.jobTitles[0])
    if (!_department) {
      return callback(new Error('Department not found'));
    }
    callback(null, _department.toJSON());
  } catch (error) {
    console.error('Error fetching department:', error);
    callback(error);
  }
}


async function GetDepartments(call, callback) {
  try {
    // const { page, pageSize } = call.request;
    console.log("input", call.request)
    const paginatedData = await getPaginatedData(department, call.request);
    console.log("output", paginatedData)
    callback(null, paginatedData);
  } catch (error) {
    console.error('Error fetching department:', error);
    callback(error);
  }
}

async function GetAllDepartments(call, callback) {
  try {
    // const { page, pageSize } = call.request;
    // console.log("input", call.request)
    // const departments = await department.findAll({include: [ department_history],raw: true});
    const departments = await department.findAll({
      raw: true,
      order: [['createdAt', 'DESC']] // Sắp xếp theo thời gian tạo, từ mới nhất đến cũ nhất
    });
    // const departments = await department.findAll({ include :[jobTitle,employee]});
    
    console.log('departments', departments)
   
    const nodes  = CreateTree(departments)
    console.log('nodes', nodes)
    callback(null, {departments : nodes});
  } catch (error) {
    console.error('Error fetching department:', error);
    callback(error);
  }
}

async function UpdateDepartment(call, callback) {
  try {
    // const { id, name, description } = call.request;
    // const _department = await department.findByPk(id);
    // if (!_department) {
    //   return callback(new Error('Department not found'));
    // }
    // await _department.update({
    //   name,
    //   description
    // });
    // callback(null, _department.toJSON());
    const { id,...rest } = call.request;
    console.log(' call.request', call.request)

    const [_department, created] = await department.findOrCreate({
      where: { id: id },
      defaults: rest ,
    });

    if (!created) {
      Object.assign(department, rest);
      await department.save();
    }

    const response = {
      created: created,
      message: created ? 'Department created successfully' : 'Department updated successfully',
      department: _department,
    };

    rabbitmq.sendMessage(_department.toJSON()); // Gửi thông điệp tới RabbitMQ


    // await rabbitmq("departments").sendToQueue(type ="create",_department.toJSON()); // Gửi thông điệp tới RabbitMQ

    callback(null, response);
  } catch (error) {
    console.error('Error updating department:', error);
    callback(error);
  }
}

async function DeleteDepartment(call, callback) {
  try {
    const { id } = call.request;
    const _department = await department.findByPk(id);
    if (!_department) {
      return callback(new Error('Department not found'));
    }
    await _department.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting department:', error);
    callback(error);
  }
}

async function CreateDepartment(call, callback) {
  const transaction = await department.sequelize.transaction(); // Start a new transaction
  try {
    console.log('call.request', call.request);
    
    const { name, parentId = null, ...rest } = call.request;

    let newNode;

    if (parentId) {
      // Handling for non-root nodes
      const parent = await department.findByPk(parentId, { transaction });

      if (!parent) {
        throw new Error('Parent not found');
      }

      // Increment the right values and everything beyond them
      await department.update(
        { rgt: literal('rgt + 2') },
        { where: { rgt: { [Op.gte]: parent.rgt } }, transaction }
      );

      // Increment the left values
      await department.update(
        { lft: literal('lft + 2') },
        { where: { lft: { [Op.gt]: parent.rgt } }, transaction }
      );

      // Insert the new node
      newNode = await department.create({
        name: name,
        lft: parent.rgt,
        rgt: parent.rgt + 1,
        ...rest
      }, { transaction });
    } else {
      // Handling for root nodes
      // Find the maximum rgt value to place the new root node at the end
      const maxRgt = await department.max('rgt', { transaction }) || 0;

      newNode = await department.create({
        name: name,
        lft: maxRgt + 1,
        rgt: maxRgt + 2,
        ...rest
      }, { transaction });
    }

    // Commit the transaction
    await transaction.commit();

    rabbitmq.sendMessage(newNode.toJSON()); // Gửi thông điệp tới RabbitMQ


    // await rabbitmq("departments").sendToQueue(type = "create", newNode.toJSON()); // Send message to RabbitMQ

    callback(null, newNode);
  } catch (error) {
    console.error('Error deleting department:', error);
    callback(error);
  }
}

async function GetJobTitlesByDepartment(call, callback) {
  try {
    // Find the department by ID
    const { id } = call.request;
    // console.log('id',id,models.department)
    // const _department = await department.findByPk(id);

    const _department = await department.findByPk(id, {
      include: {
        model: jobTitle,
        include: { // Nested include for deeper levels (optional)
          model: employee /* Your next associated model */,
          // ... further nested includes if needed
        },
      },
    });


    // if (!_department) {
    //   console.error('Department not found');
    //   return callback(new Error('Department not found'), null);
    // }

    // // console.log('departmentWithDetails',_department.jobTitles)
    // // // const _employees = await _department.getEmployees();
    // const _jobtitle = await _department.getJobTitles();
    // const _employees = await _jobtitle.getEmployees();

    console.log('_employees', _department)

    // const result = {
    //   department : _department, 
    //   employees : _employees ,
    //   jobtitle : _jobtitle
    // }

    // // console.log('result',result)
    // // Call callback with job titles response
    callback(null, _department);
  } catch (error) {
    console.error('Error getting job titles by department:', error);
    callback(error, null); // Call callback with error
  }
}

module.exports = {
  getDepartment,
  // GetDepartments,
  GetAllDepartments,
  // GetJobTitlesByDepartment,
  CreateDepartment,
  UpdateDepartment,
  DeleteDepartment
};
