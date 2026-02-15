// ResourceController.js
const {Resource} = require('../sequelize');



async function createResource(call, callback) {
  try {
    const { name, description } = call.request;
    const _Resource = await Resource.create({
      name,
      description
    });
    callback(null, _Resource.toJSON());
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
