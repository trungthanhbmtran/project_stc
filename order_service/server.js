const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const packageDefinition = protoLoader.loadSync('order.proto', {});
const orderPackage = grpc.loadPackageDefinition(packageDefinition).order;

// Mock data for storing orders (for demonstration purposes)
const orders = {
  '1': { id: '1', product: 'Product 1', quantity: 2 },
  '2': { id: '2', product: 'Product 2', quantity: 1 },
  '3': { id: '3', product: 'Product 3', quantity: 3 }
};

// RPC implementation for creating an order
function createOrder(call, callback) {
  const { id, product, quantity } = call.request;
  console.log(`Received order for ${product}`);
  // Store the order (for demonstration purposes)
  orders[id] = { id, product, quantity };
  callback(null, { id, status: 'CONFIRMED' });
}

// RPC implementation for retrieving an order
function getOrder(call, callback) {
  const { id } = call.request;
  const order = orders[id];
  console.log('order',order)
  if (order) {
    callback(null, order);
  } else {
    callback({
      code: grpc.status.NOT_FOUND,
      details: 'Order not found',
    });
  }
}

// RPC implementation for updating an order
function updateOrder(call, callback) {
  const { id, product, quantity } = call.request;
  if (orders[id]) {
    orders[id] = { id, product, quantity };
    callback(null, { id, status: 'UPDATED' });
  } else {
    callback({
      code: grpc.status.NOT_FOUND,
      details: 'Order not found',
    });
  }
}

// RPC implementation for deleting an order
function deleteOrder(call, callback) {
  const { id } = call.request;
  if (orders[id]) {
    delete orders[id];
    callback(null, { status: 'DELETED' });
  } else {
    callback({
      code: grpc.status.NOT_FOUND,
      details: 'Order not found',
    });
  }
}

// Create gRPC server
const server = new grpc.Server();

// Add service methods with corresponding RPC implementations
server.addService(orderPackage.OrderService.service, {
  CreateOrder: createOrder,
  GetOrder: getOrder,
  UpdateOrder: updateOrder,
  DeleteOrder: deleteOrder,
});

// Start the server
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error('Error starting server:', err);
    return;
  }
  console.log(`Server running at http://0.0.0.0:${port}`);
});