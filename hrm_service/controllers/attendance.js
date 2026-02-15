// _attendanceController.js
const {attendance} = require('../sequelize');

async function markAttendance(call, callback) {
  try {
    const { employeeId, timestamp, status } = call.request;
    const _attendance = await attendance.create({
      employeeId,
      timestamp,
      status
    });
    callback(null, _attendance.toJSON());
  } catch (error) {
    console.error('Error marking _attendance:', error);
    callback(error);
  }
}

async function getAttendance(call, callback) {
  try {
    const { id } = call.request;
    const _attendance = await attendance.findByPk(id);
    if (!_attendance) {
      return callback(new Error('_attendance record not found'));
    }
    callback(null, _attendance.toJSON());
  } catch (error) {
    console.error('Error fetching _attendance:', error);
    callback(error);
  }
}

async function updateAttendance(call, callback) {
  try {
    const { id, employeeId, timestamp, status } = call.request;
    const _attendance = await attendance.findByPk(id);
    if (!_attendance) {
      return callback(new Error('_attendance record not found'));
    }
    await attendance.update({
      employeeId,
      timestamp,
      status
    });
    callback(null, _attendance.toJSON());
  } catch (error) {
    console.error('Error updating _attendance:', error);
    callback(error);
  }
}

async function deleteAttendance(call, callback) {
  try {
    const { id } = call.request;
    const _attendance = await attendance.findByPk(id);
    if (!_attendance) {
      return callback(new Error('_attendance record not found'));
    }
    await attendance.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting _attendance:', error);
    callback(error);
  }
}

module.exports = {
  markAttendance,
  getAttendance,
  updateAttendance,
  deleteAttendance
};
