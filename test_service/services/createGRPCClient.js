const { loadPackageDefinition, credentials } = require('@grpc/grpc-js');
const { loadSync } = require('@grpc/proto-loader');
const path = require("path");

function createGRPCClient(protoFile, serviceName, address) {
    const protoFilePath = path.join(__dirname, '../proto', `${protoFile}.proto`);
    console.log('protoFilePath',protoFilePath)
    const packageDefinition = loadSync(protoFilePath, {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
    });
    const serviceProto = loadPackageDefinition(packageDefinition)[protoFile];

    // Create gRPC client
    const client = new serviceProto[serviceName](address, credentials.createInsecure());

    return client;
}

async function executeGRPCClientMethod(protoFile, serviceName, address, method, requestData) {
    const client = createGRPCClient(protoFile, serviceName, address);
    return new Promise((resolve, reject) => {
        client[method](requestData, (err, response) => {
            if (err) {
                reject(err);
            } else {
                resolve(response);
            }
        });
    });
}

module.exports = { executeGRPCClientMethod,createGRPCClient };

