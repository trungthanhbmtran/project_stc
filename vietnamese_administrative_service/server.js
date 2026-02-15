const {loadPackageDefinition,Server,ServerCredentials} = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
// const { createUser,assignRole,checkPermission } = require('./services/userService');
// const sequelize = require('./config/database');
// const controllers = require('./controllers/employee');
const path = require("path");
const { loadControllers } = require('./utils/common');

const controllersDir  = path.join(__dirname, 'controllers')


let packageDefinition;
function loadProto() {
    if (!packageDefinition) {
        packageDefinition = protoLoader.loadSync('.proto');
    }
    return packageDefinition;
}
const Package = loadPackageDefinition(loadProto()).administrative_units;



// Cache server credentials
const serverCredentials = ServerCredentials.createInsecure();

const server = new Server();

const controllers = loadControllers(controllersDir);

// console.log('controllers',controllers)

Object.entries(controllers).forEach(([serviceName, methods]) => {
  console.log('serviceName',methods)
  server.addService(Package[serviceName].service, methods);
});


server.bindAsync('0.0.0.0:50052', serverCredentials, (err, port) => {
  if (err) {
    console.error('Error starting server:', err);
    return;
  }
  console.log(`Server running at http://0.0.0.0:${port}`);
});
