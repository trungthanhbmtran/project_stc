const {loadPackageDefinition,Server,ServerCredentials} = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require("path");
const {ReflectionService} = require('@grpc/reflection');
const { HealthImplementation, ServingStatusMap } =require('grpc-health-check')

// const { createClient } = require('redis');
// const reflection = require('grpc-reflection-js');

// const initRedis = require('./database/init.redis')
// initRedis.initRedis()
const { loadControllers } = require('./utils/common');

const controllersDir  = path.join(__dirname, 'controllers')
const logger = require('./middleware/logger')
// const morgan = require('morgan')
// const helmet = require('helmet')
// const compression = require('compression')
// const responseTime = require('response-time')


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
const Package = loadPackageDefinition(loadProto()).population;



// Cache server credentials
const serverCredentials = ServerCredentials.createInsecure();

// function logInterceptor(call, callback) {
//   const start = Date.now();
//   callback(null, call.request, (err, response) => {
//     const end = Date.now();
//     logger.info(`gRPC Call: ${call.methodName}, Duration: ${end - start}ms`);
//     if (err) {
//       logger.error(`gRPC Error: ${err.message}`);
//     }
//   });
// }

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


server.bindAsync('0.0.0.0:50054', serverCredentials, (err, port) => {
  if (err) {
    console.error('Error starting server:', err);
    return;
  }
  console.log(`Server running at http://0.0.0.0:${port}`);
});
