const {loadPackageDefinition,Server,ServerCredentials} = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require("path");
const {ReflectionService} = require('@grpc/reflection');
const { HealthImplementation, ServingStatusMap } =require('grpc-health-check')

const { loadControllers } = require('./utils/common');
// Thêm dòng import này
const db = require('./sequelize');

const controllersDir  = path.join(__dirname, 'controllers');
const protoDir = path.join(__dirname);

const statusMap = {
  'ServiceFoo': 'SERVING',
  'ServiceBar': 'NOT_SERVING',
  '': 'NOT_SERVING',
};

let packageDefinition;
function loadProto() {
    if (!packageDefinition) {
        packageDefinition = protoLoader.loadSync(path.join(protoDir, '.proto'));
    }
    return packageDefinition;
}
const Package = loadPackageDefinition(loadProto()).auth;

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

Object.entries(controllers).forEach(([serviceName, methods]) => {
  server.addService(Package[serviceName].service, methods);
});
server.bindAsync('0.0.0.0:50053', serverCredentials, async (err, port) => {
  if (err) {
    console.error('Error starting server:', err);
    return;
  }
  
  try {
    await db.sequelize.authenticate();
    await db.sequelize.sync({ force: false });
    console.log('Database connection established and synchronized successfully.');
    console.log(`Server running at http://0.0.0.0:${port}`);
  } catch (error) {
    console.error('Database connection or synchronization failed:', error);
    process.exit(1);
  }
});
