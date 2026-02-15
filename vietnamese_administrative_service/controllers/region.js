// benefitController.js
const {region} = require('../sequelize');

async function createRegion(call, callback) {
  try {
    const { name, description } = call.request;
    const _region = await region.create({
      name,
      description
    });
    callback(null, _region.toJSON());
  } catch (error) {
    console.error('Error creating _region:', error);
    callback(error);
  }
}

async function getRegion(call, callback) {
  try {
    const { id } = call.request;
    console.log('id',id)
    const _region = await region.findByPk(id);
    if (!_region) {
      return callback(new Error('_region not found'));
    }
    callback(null, _region.toJSON());
  } catch (error) {
    console.error('Error fetching _region:', error);
    callback(error);
  }
}

async function updateRegion(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _region = await region.findByPk(id);
    if (!_region) {
      return callback(new Error('_region not found'));
    }
    await _region.update({
      name,
      description
    });
    callback(null, _region.toJSON());
  } catch (error) {
    console.error('Error updating _region:', error);
    callback(error);
  }
}

async function deleteRegion(call, callback) {
  try {
    const { id } = call.request;
    const _region = await region.findByPk(id);
    if (!_region) {
      return callback(new Error('_region not found'));
    }
    await _region.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _region:', error);
    callback(error);
  }
}

module.exports = {
  createRegion,
  getRegion,
  updateRegion,
  deleteRegion
};
