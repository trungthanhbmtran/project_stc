// leaveRequestController.js
const {leaverequest} = require('../sequelize');

async function createLeaveRequest(call, callback) {
  try {
    const { employeeId, startDate, endDate, leaveType } = call.request;
    const _leaveRequest = await leaverequest.create({
      employeeId,
      startDate,
      endDate,
      leaveType
    });
    callback(null, _leaveRequest.toJSON());
  } catch (error) {
    console.error('Error creating leave request:', error);
    callback(error);
  }
}

async function getLeaveRequest(call, callback) {
  try {
    const { id } = call.request;
    const _leaveRequest = await leaverequest.findByPk(id);
    if (!_leaveRequest) {
      return callback(new Error('Leave request not found'));
    }
    callback(null, _leaveRequest.toJSON());
  } catch (error) {
    console.error('Error fetching leave request:', error);
    callback(error);
  }
}

async function updateLeaveRequest(call, callback) {
  try {
    const { id, startDate, endDate, leaveType } = call.request;
    const _leaveRequest = await leaverequest.findByPk(id);
    if (!_leaveRequest) {
      return callback(new Error('Leave request not found'));
    }
    await _leaveRequest.update({
      startDate,
      endDate,
      leaveType
    });
    callback(null, _leaveRequest.toJSON());
  } catch (error) {
    console.error('Error updating leave request:', error);
    callback(error);
  }
}

async function deleteLeaveRequest(call, callback) {
  try {
    const { id } = call.request;
    const _leaveRequest = await leaverequest.findByPk(id);
    if (!_leaveRequest) {
      return callback(new Error('Leave request not found'));
    }
    await _leaveRequest.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting leave request:', error);
    callback(error);
  }
}

module.exports = {
  createLeaveRequest,
  getLeaveRequest,
  updateLeaveRequest,
  deleteLeaveRequest
};
