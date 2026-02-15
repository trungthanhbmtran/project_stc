// benefitController.js
const {unit} = require('../sequelize');

async function createUnit(call, callback) {
  try {
    const { name, description } = call.request;
    const _unit = await unit.create({
      name,
      description
    });
    callback(null, _unit.toJSON());
  } catch (error) {
    console.error('Error creating _unit:', error);
    callback(error);
  }
}

async function getUnit(call, callback) {
  try {
    const { id } = call.request;
    const _unit = await unit.findByPk(id);
    if (!_unit) {
      return callback(new Error('_unit not found'));
    }
    callback(null, _unit.toJSON());
  } catch (error) {
    console.error('Error fetching _unit:', error);
    callback(error);
  }
}

async function updateUnit(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _unit = await unit.findByPk(id);
    if (!_unit) {
      return callback(new Error('_unit not found'));
    }
    await _unit.update({
      name,
      description
    });
    callback(null, _unit.toJSON());
  } catch (error) {
    console.error('Error updating _unit:', error);
    callback(error);
  }
}

async function deleteUnit(call, callback) {
  try {
    const { id } = call.request;
    const _unit = await unit.findByPk(id);
    if (!_unit) {
      return callback(new Error('_unit not found'));
    }
    await _unit.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _unit:', error);
    callback(error);
  }
}

module.exports = {
  createUnit,
  getUnit,
  updateUnit,
  deleteUnit
};
