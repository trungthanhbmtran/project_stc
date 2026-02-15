const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const amqp = require('amqplib');

// Load định nghĩa proto
const packageDefinition = protoLoader.loadSync(
  'rmq-global.proto',
  {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  }
);

const rmqGlobalService = grpc.loadPackageDefinition(packageDefinition).rmqglobal;

const server = new grpc.Server();

// Lưu trữ kết nối RabbitMQ và các kênh
const connections = {};
const channels = {};

// Xử lý yêu cầu kết nối
const connect = (call, callback) => {
  const { host, port, username, password } = call.request;

  amqp.connect(`amqp://${username}:${password}@${host}:${port}`)
    .then(conn => {
      connections[call.metadata.get('client-id')[0]] = conn; // Lưu trữ kết nối theo client ID
      callback(null, { success: true });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu tạo kênh
const createChannel = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const connection = connections[clientId];

  if (!connection) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa kết nối đến RabbitMQ' });
    return;
  }

  connection.createChannel()
    .then(channel => {
      channels[clientId] = channel; // Lưu trữ kênh theo client ID
      callback(null, { success: true });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu tạo exchange
const createExchange = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const channel = channels[clientId];

  if (!channel) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa tạo kênh RabbitMQ' });
    return;
  }

  const { exchange, type } = call.request;
  channel.assertExchange(exchange, type)
    .then(() => {
      callback(null, { success: true });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu liên kết queue
const bindQueue = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const channel = channels[clientId];

  if (!channel) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa tạo kênh RabbitMQ' });
    return;
  }

  const { queue, exchange, routingKey } = call.request;
  channel.bindQueue(queue, exchange, routingKey)
    .then(() => {
      callback(null, { success: true });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu publish
const publish = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const channel = channels[clientId];

  if (!channel) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa tạo kênh RabbitMQ' });
    return;
  }

  const { exchange, routingKey, message } = call.request;
  channel.publish(exchange, routingKey, Buffer.from(message))
    .then(() => {
      callback(null, { success: true });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu subscribe
const subscribe = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const channel = channels[clientId];

  if (!channel) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa tạo kênh RabbitMQ' });
    return;
  }

  const { queue } = call.request;
  channel.assertQueue(queue, { durable: false })
    .then(() => {
      channel.consume(queue, (msg) => {
        if (msg !== null) {
          callback(null, { message: msg.content.toString(), ack: false });
          // Bạn có thể thêm logic xử lý ack (xác nhận) ở đây
        }
      });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu consume
const consume = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const channel = channels[clientId];

  if (!channel) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa tạo kênh RabbitMQ' });
    return;
  }

  const { queue } = call.request;
  channel.assertQueue(queue, { durable: false })
    .then(() => {
      channel.consume(queue, (msg) => {
        if (msg !== null) {
          callback(null, { message: msg.content.toString() });
          // Bạn có thể thêm logic xử lý ack (xác nhận) ở đây
        }
      });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Xử lý yêu cầu đóng kênh
const closeChannel = (call, callback) => {
  const clientId = call.metadata.get('client-id')[0];
  const channel = channels[clientId];

  if (!channel) {
    callback({ code: grpc.status.FAILED_PRECONDITION, message: 'Chưa tạo kênh RabbitMQ' });
    return;
  }

  channel.close()
    .then(() => {
      delete channels[clientId];
      callback(null, { success: true });
    })
    .catch(error => {
      callback(error, { success: false, error: error.message });
    });
};

// Thêm dịch vụ vào server
server.addService(rmqGlobalService.RMQGlobalService.service, {
  Connect: connect,
  CreateChannel: createChannel,
  CreateExchange: createExchange,
  BindQueue: bindQueue,
  Publish: publish,
  Subscribe: subscribe,
  Consume: consume,
  CloseChannel: closeChannel,
});

// Khởi động server gRPC
server.bindAsync('0.0.0.0:50060', grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(`RMQGlobalService đã khởi động trên cổng ${port}`);
  server.start();
});