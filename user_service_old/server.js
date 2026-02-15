const {loadPackageDefinition,Server,ServerCredentials} = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const { createUser,assignRole,checkPermission } = require('./services/userService');
// const sequelize = require('./database/config');

let packageDefinition;
function loadProto() {
    if (!packageDefinition) {
        packageDefinition = protoLoader.loadSync('.proto');
    }
    return packageDefinition;
}
const Package = loadPackageDefinition(loadProto()).auth;




// Cache server credentials
const serverCredentials = ServerCredentials.createInsecure();


const server = new Server();

// Add service methods with corresponding RPC implementations
server.addService(Package.AuthService.service, {
  CreateUser: createUser,
  AssignRole: assignRole,
  CheckPermission: checkPermission,
});

server.bindAsync('0.0.0.0:50053', serverCredentials, (err, port) => {
  if (err) {
    console.error('Error starting server:', err);
    return;
  }
  console.log(`Server running at http://0.0.0.0:${port}`);
});
