// ResourceController.js
const {Resource} = require('../sequelize');
const RabbitMQService = require('../services/rabbitmq_service');


// const rabbitmq = new RabbitMQService('resources');


async function createResource(call, callback) {
  try {
    const {name, ...rest} = call.request;
   
    const [_Resource, created] = await Resource.findOrCreate({
      where: { name:  name },
      defaults: rest,
    });
    const response = {
      created: created,
      message: created ? 'Resource  successfully' : 'Resource already exists',
      data: _Resource
    };

    console.log("response",response)
    
    // console.log("response",_roles.toJSON())
    RabbitMQService.sendMessage("resources",_Resource); // Gửi thông điệp tới RabbitMQ

    callback(null, response);
  } catch (error) {
    console.error('Error creating Resource:', error);
    callback(error);
  }
}

async function getResource(call, callback) {
  try {
    const { id } = call.request;
    const _Resource = await Resource.findByPk(id);
    if (!_Resource) {
      return callback(new Error('Resource not found'));
    }
    callback(null, _Resource.toJSON());
  } catch (error) {
    console.error('Error fetching Resource:', error);
    callback(error);
  }
}

async function updateResource(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _Resource = await Resource.findByPk(id);
    if (!_Resource) {
      return callback(new Error('Resource not found'));
    }
    await _Resource.update({
      name,
      description
    });
    callback(null, _Resource.toJSON());
  } catch (error) {
    console.error('Error updating Resource:', error);
    callback(error);
  }
}

async function deleteResource(call, callback) {
  try {
    const { id } = call.request;
    const _Resource = await Resource.findByPk(id);
    if (!_Resource) {
      return callback(new Error('Resource not found'));
    }
    await _Resource.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting Resource:', error);
    callback(error);
  }
}

module.exports = {
  createResource,
  getResource,
  updateResource,
  deleteResource
};
