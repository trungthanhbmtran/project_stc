// employmentHistoryController.js
const {employmenthistory} = require('../sequelize');

async function createEmploymentHistory(call, callback) {
  try {
    const { employeeId, startDate, endDate, position, company } = call.request;
    const _employmentHistory = await employmenthistory.create({
      employeeId,
      startDate,
      endDate,
      position,
      company
    });
    callback(null, _employmentHistory.toJSON());
  } catch (error) {
    console.error('Error creating employment history:', error);
    callback(error);
  }
}

async function getEmploymentHistory(call, callback) {
  try {
    const { id } = call.request;
    const _employmentHistory = await employmenthistory.findByPk(id);
    if (!_employmentHistory) {
      return callback(new Error('Employment history not found'));
    }
    callback(null, _employmentHistory.toJSON());
  } catch (error) {
    console.error('Error fetching employment history:', error);
    callback(error);
  }
}

async function updateEmploymentHistory(call, callback) {
  try {
    const { id, startDate, endDate, position, company } = call.request;
    const _employmentHistory = await employmenthistory.findByPk(id);
    if (!_employmentHistory) {
      return callback(new Error('Employment history not found'));
    }
    await _employmentHistory.update({
      startDate,
      endDate,
      position,
      company
    });
    callback(null, _employmentHistory.toJSON());
  } catch (error) {
    console.error('Error updating employment history:', error);
    callback(error);
  }
}

async function deleteEmploymentHistory(call, callback) {
  try {
    const { id } = call.request;
    const _employmentHistory = await employmenthistory.findByPk(id);
    if (!_employmentHistory) {
      return callback(new Error('Employment history not found'));
    }
    await _employmentHistory.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting employment history:', error);
    callback(error);
  }
}

module.exports = {
  createEmploymentHistory,
  getEmploymentHistory,
  updateEmploymentHistory,
  deleteEmploymentHistory
};
