// PermissionController.js
const {Permission} = require('../sequelize');

const RabbitMQService = require('../services/rabbitmq_service');


const rabbitmq = new RabbitMQService('permissions');

async function createPermission(call, callback) {
  try {
    const { name,...rest } = call.request;
    const [_Permission, created] = await Permission.findOrCreate({
      where: { name: name },
      defaults: rest,
    });

    const response = {
      created: created,
      message: created ? 'Permission created successfully' : 'Permission already exists',
      person: _Permission,
    };

    rabbitmq.sendMessage(_Permission.toJSON()); // Gửi thông điệp tới RabbitMQ


    callback(null, response);
  } catch (error) {
    console.error('Error creating Permission:', error);
    callback(error);
  }
}

async function getPermission(call, callback) {
  try {
    const { id } = call.request;
    const _Permission = await Permission.findByPk(id);
    if (!_Permission) {
      return callback(new Error('Permission not found'));
    }
    callback(null, _Permission.toJSON());
  } catch (error) {
    console.error('Error fetching Permission:', error);
    callback(error);
  }
}

async function updatePermission(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _Permission = await Permission.findByPk(id);
    if (!_Permission) {
      return callback(new Error('Permission not found'));
    }
    await _Permission.update({
      name,
      description
    });
    callback(null, _Permission.toJSON());
  } catch (error) {
    console.error('Error updating Permission:', error);
    callback(error);
  }
}

async function deletePermission(call, callback) {
  try {
    const { id } = call.request;
    const _Permission = await Permission.findByPk(id);
    if (!_Permission) {
      return callback(new Error('Permission not found'));
    }
    await _Permission.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting Permission:', error);
    callback(error);
  }
}


module.exports = {
  createPermission,
  getPermission,
  updatePermission,
  deletePermission
};
