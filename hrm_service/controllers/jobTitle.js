// jobTitleController.js
// const JobTitle = require('../models/jobTitle');
const {jobTitle} = require('../sequelize');

async function createJobTitle(call, callback) {
  try {
    console.log('call.request',call.request)
    const { name, description,departmentId } = call.request;
    const _jobTitle = await jobTitle.create({
      name,
      description,
      departmentId
    });
    callback(null, _jobTitle.toJSON());
  } catch (error) {
    console.error('Error creating job title:', error);
    callback(error);
  }
}

async function getJobTitle(call, callback) {
  try {
    const { id } = call.request;
    const _jobTitle = await jobTitle.findByPk(id);
    if (!_jobTitle) {
      return callback(new Error('Job title not found'));
    }
    callback(null, _jobTitle.toJSON());
  } catch (error) {
    console.error('Error fetching job title:', error);
    callback(error);
  }
}

async function updateJobTitle(call, callback) {
  try {
    const { id, title, description } = call.request;
    const _jobTitle = await jobTitle.findByPk(id);
    if (!_jobTitle) {
      return callback(new Error('Job title not found'));
    }
    await _jobTitle.update({
      title,
      description
    });
    callback(null, _jobTitle.toJSON());
  } catch (error) {
    console.error('Error updating job title:', error);
    callback(error);
  }
}

async function deleteJobTitle(call, callback) {
  try {
    const { id } = call.request;
    const _jobTitle = await jobTitle.findByPk(id);
    if (!_jobTitle) {
      return callback(new Error('Job title not found'));
    }
    await _jobTitle.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting job title:', error);
    callback(error);
  }
}

module.exports = {
  createJobTitle,
  getJobTitle,
  updateJobTitle,
  deleteJobTitle
};
