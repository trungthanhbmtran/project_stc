const postsServiceService = require('../services/postsService');


async function CrateMyFunction(call, callback) {
    const response = await postsServiceService.crateMyFunction(call.request);
    callback(null, response);
}

async function UpdateMyFunction(call, callback) {
    const response = await postsServiceService.updateMyFunction(call.request);
    callback(null, response);
}

module.exports = {
    CrateMyFunction,
    UpdateMyFunction
};
