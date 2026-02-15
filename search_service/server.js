const { Server, ServerCredentials, loadPackageDefinition } = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const { getAllDocuments, search } = require('./services/search-service');
const { startConsumers } = require('./rabbitmq_consumer');
// const RabbitMQService = require('./services/rabbitmq');
// const { createIndex } = require('./services/mapping');

// Load the gRPC proto file
const PROTO_PATH = __dirname + '/search.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});
const SearchProto = loadPackageDefinition(packageDefinition).search.SearchService;

// Elasticsearch client

// Define the mapping

// Create the index with the mapping

// Start the gRPC server
const server = new Server();
server.addService(SearchProto.service, { SearchDocuments: search, GetAllDocuments: getAllDocuments });

const serverCredentials = ServerCredentials.createInsecure();

const main = async () => {
  server.bindAsync('0.0.0.0:50058', serverCredentials, async (err, port) => {
    if (err) {
      console.error('Error starting server:', err);
      return;
    }
    try {
      // Use rabbitMQ instance for further operations
      // startConsumers(rabbitMQ);
      console.log(`Server running at http://0.0.0.0:${port}`);
    } catch (error) {
      console.error('Failed to connect to RabbitMQ:', error);
    }
  });
}

startConsumers().then(main);
