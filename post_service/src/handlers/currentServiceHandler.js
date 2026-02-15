const currentServiceService = require('../services/currentService');


async function CrateMyFunction(call, callback) {
    const response = await currentServiceService.crateMyFunction(call.request);
    callback(null, response);
}

async function UpdateMyFunction(call, callback) {
    const response = await currentServiceService.updateMyFunction(call.request);
    callback(null, response);
}

module.exports = {
    CrateMyFunction,
    UpdateMyFunction
};
