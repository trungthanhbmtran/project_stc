// salaryController.js
const {salary} = require('../sequelize');

async function createSalary(call, callback) {
  try {
    const { employeeId, amount, bonuses } = call.request;
    const _salary = await salary.create({
      employeeId,
      amount,
      bonuses
    });
    callback(null, _salary.toJSON());
  } catch (error) {
    console.error('Error creating salary:', error);
    callback(error);
  }
}

async function getSalary(call, callback) {
  try {
    const { id } = call.request;
    const _salary = await salary.findByPk(id);
    if (!_salary) {
      return callback(new Error('Salary not found'));
    }
    callback(null, _salary.toJSON());
  } catch (error) {
    console.error('Error fetching salary:', error);
    callback(error);
  }
}

async function updateSalary(call, callback) {
  try {
    const { id, amount, bonuses } = call.request;
    const _salary = await salary.findByPk(id);
    if (!_salary) {
      return callback(new Error('Salary not found'));
    }
    await _salary.update({
      amount,
      bonuses
    });
    callback(null, salary.toJSON());
  } catch (error) {
    console.error('Error updating salary:', error);
    callback(error);
  }
}

async function deleteSalary(call, callback) {
  try {
    const { id } = call.request;
    const _salary = await salary.findByPk(id);
    if (!_salary) {
      return callback(new Error('Salary not found'));
    }
    await _salary.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting salary:', error);
    callback(error);
  }
}

module.exports = {
  createSalary,
  getSalary,
  updateSalary,
  deleteSalary
};
