// benefitController.js
const {provice} = require('../sequelize');

async function createProvice(call, callback) {
  try {
    const { name, description } = call.request;
    const _provice = await provice.create({
      name,
      description
    });
    callback(null, _provice.toJSON());
  } catch (error) {
    console.error('Error creating _provice:', error);
    callback(error);
  }
}

async function getProvice(call, callback) {
  try {
    const { id } = call.request;
    const _provice = await provice.findByPk(id);
    if (!_provice) {
      return callback(new Error('_provice not found'));
    }
    callback(null, _provice.toJSON());
  } catch (error) {
    console.error('Error fetching _provice:', error);
    callback(error);
  }
}

async function updateProvice(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _provice = await provice.findByPk(id);
    if (!_provice) {
      return callback(new Error('_provice not found'));
    }
    await _provice.update({
      name,
      description
    });
    callback(null, _provice.toJSON());
  } catch (error) {
    console.error('Error updating _provice:', error);
    callback(error);
  }
}

async function deleteProvice(call, callback) {
  try {
    const { id } = call.request;
    const _provice = await provice.findByPk(id);
    if (!_provice) {
      return callback(new Error('_provice not found'));
    }
    await _provice.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _provice:', error);
    callback(error);
  }
}

module.exports = {
  createProvice,
  getProvice,
  updateProvice,
  deleteProvice
};
