const departmentServiceService = require('../services/departmentService');


async function CrateMyDepaFunction(call, callback) {
    const response = await departmentServiceService.crateMyDepaFunction(call.request);
    callback(null, response);
}

async function UpdateMyDepaFunction(call, callback) {
    const response = await departmentServiceService.updateMyDepaFunction(call.request);
    callback(null, response);
}

module.exports = {
    CrateMyDepaFunction,
    UpdateMyDepaFunction
};
