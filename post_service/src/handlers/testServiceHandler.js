const testServiceService = require('../services/testService');


async function CrateMyFunction(call, callback) {
    const response = await testServiceService.crateMyFunction(call.request);
    callback(null, response);
}

async function UpdateMyFunction(call, callback) {
    const response = await testServiceService.updateMyFunction(call.request);
    callback(null, response);
}

module.exports = {
    CrateMyFunction,
    UpdateMyFunction
};
