// benefitController.js
const {ward} = require('../sequelize');

async function createWard(call, callback) {
  try {
    const { name, description } = call.request;
    const _ward = await ward.create({
      name,
      description
    });
    callback(null, _ward.toJSON());
  } catch (error) {
    console.error('Error creating _ward:', error);
    callback(error);
  }
}

async function getWard(call, callback) {
  try {
    const { id } = call.request;
    const _ward = await ward.findByPk(id);
    if (!_ward) {
      return callback(new Error('_ward not found'));
    }
    callback(null, _ward.toJSON());
  } catch (error) {
    console.error('Error fetching _ward:', error);
    callback(error);
  }
}

async function updateWard(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _ward = await ward.findByPk(id);
    if (!_ward) {
      return callback(new Error('_ward not found'));
    }
    await _ward.update({
      name,
      description
    });
    callback(null, _ward.toJSON());
  } catch (error) {
    console.error('Error updating _ward:', error);
    callback(error);
  }
}

async function deleteWard(call, callback) {
  try {
    const { id } = call.request;
    const _ward = await ward.findByPk(id);
    if (!_ward) {
      return callback(new Error('_ward not found'));
    }
    await _ward.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _ward:', error);
    callback(error);
  }
}

module.exports = {
  createWard,
  getWard,
  updateWard,
  deleteWard
};
