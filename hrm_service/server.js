const {loadPackageDefinition,Server,ServerCredentials} = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
// const { createUser,assignRole,checkPermission } = require('./services/userService');
// const sequelize = require('./config/database');
// const controllers = require('./controllers/employee');
const path = require("path");
const {ReflectionService} = require('@grpc/reflection');
const { HealthImplementation, ServingStatusMap } =require('grpc-health-check')
const { loadControllers } = require('./utils/common');
const controllersDir  = path.join(__dirname, 'controllers')


const statusMap = {
  'ServiceFoo': 'SERVING',
  'ServiceBar': 'NOT_SERVING',
  '': 'NOT_SERVING',
};


let packageDefinition;
function loadProto() {
    if (!packageDefinition) {
        packageDefinition = protoLoader.loadSync('.proto');
    }
    return packageDefinition;
}
const Package = loadPackageDefinition(loadProto()).hrm;



// Cache server credentials
const serverCredentials = ServerCredentials.createInsecure();

const server = new Server();

const reflection = new ReflectionService(packageDefinition);

reflection.addToServer(server);

const healthImpl = new HealthImplementation(statusMap);

healthImpl.addToServer(server);

// When ServiceBar comes up
healthImpl.setStatus('serviceBar', 'SERVING');
const controllers = loadControllers(controllersDir);

// console.log('controllers',controllers)

Object.entries(controllers).forEach(([serviceName, methods]) => {
  // console.log('serviceName',serviceName)
  server.addService(Package[serviceName].service, methods);
});


server.bindAsync('0.0.0.0:50052', serverCredentials, (err, port) => {
  if (err) {
    console.error('Error starting server:', err);
    return;
  }
  console.log(`Server running at http://0.0.0.0:${port}`);
});
