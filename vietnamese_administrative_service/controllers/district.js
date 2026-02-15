// benefitController.js
const {disctrict} = require('../sequelize');

async function createDistrict(call, callback) {
  try {
    const { name, description } = call.request;
    const _disctrict = await disctrict.create({
      name,
      description
    });
    callback(null, _disctrict.toJSON());
  } catch (error) {
    console.error('Error creating _disctrict:', error);
    callback(error);
  }
}

async function getDistrict(call, callback) {
  try {
    const { id } = call.request;
    console.log('id',id)
    const _disctrict = await disctrict.findByPk(id);
    if (!_disctrict) {
      return callback(new Error('_disctrict not found'));
    }
    callback(null, _disctrict.toJSON());
  } catch (error) {
    console.error('Error fetching _disctrict:', error);
    callback(error);
  }
}

async function updateDistrict(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _disctrict = await disctrict.findByPk(id);
    if (!_disctrict) {
      return callback(new Error('_disctrict not found'));
    }
    await _disctrict.update({
      name,
      description
    });
    callback(null, _disctrict.toJSON());
  } catch (error) {
    console.error('Error updating _disctrict:', error);
    callback(error);
  }
}

async function deleteDistrict(call, callback) {
  try {
    const { id } = call.request;
    const _disctrict = await disctrict.findByPk(id);
    if (!_disctrict) {
      return callback(new Error('_disctrict not found'));
    }
    await _disctrict.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _disctrict:', error);
    callback(error);
  }
}

module.exports = {
  createDistrict,
  getDistrict,
  updateDistrict,
  deleteDistrict
};
