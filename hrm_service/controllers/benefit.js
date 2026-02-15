// _benefitController.js
const {benefit} = require('../sequelize');

async function createBenefit(call, callback) {
  try {
    const { name, description } = call.request;
    const _benefit = await benefit.create({
      name,
      description
    });
    callback(null, _benefit.toJSON());
  } catch (error) {
    console.error('Error creating _benefit:', error);
    callback(error);
  }
}

async function getBenefit(call, callback) {
  try {
    const { id } = call.request;
    const _benefit = await benefit.findByPk(id);
    if (!_benefit) {
      return callback(new Error('_benefit not found'));
    }
    callback(null, _benefit.toJSON());
  } catch (error) {
    console.error('Error fetching _benefit:', error);
    callback(error);
  }
}

async function updateBenefit(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _benefit = await benefit.findByPk(id);
    if (!_benefit) {
      return callback(new Error('_benefit not found'));
    }
    await _benefit.update({
      name,
      description
    });
    callback(null, _benefit.toJSON());
  } catch (error) {
    console.error('Error updating _benefit:', error);
    callback(error);
  }
}

async function deleteBenefit(call, callback) {
  try {
    const { id } = call.request;
    const _benefit = await benefit.findByPk(id);
    if (!_benefit) {
      return callback(new Error('_benefit not found'));
    }
    await _benefit.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _benefit:', error);
    callback(error);
  }
}

module.exports = {
  createBenefit,
  getBenefit,
  updateBenefit,
  deleteBenefit
};
