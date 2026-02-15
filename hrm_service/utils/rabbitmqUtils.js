const amqp = require('amqplib/callback_api');

let connection = null;

function connectRabbitMQ() {
  return new Promise((resolve, reject) => {
    if (connection) {
      resolve(connection);
      return;
    }

    amqp.connect('amqp://rabbitmq', function(error0, conn) {
      if (error0) {
        reject(error0);
      } else {
        connection = conn;
        resolve(connection);
      }
    });
  });
}

function sendMessageToQueue(queue, message) {
  return connectRabbitMQ().then((connection) => {
    return new Promise((resolve, reject) => {
      connection.createChannel(function(error1, channel) {
        if (error1) {
          reject(error1);
          return;
        }

        channel.assertQueue(queue, {
          durable: false
        });

        channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
        console.log(" [x] Sent %s", message);
        resolve();
      });
    });
  });
}

function listenForMessages(queue, callback) {
  connectRabbitMQ().then((connection) => {
    connection.createChannel(function(error1, channel) {
      if (error1) {
        throw error1;
      }

      channel.assertQueue(queue, {
        durable: false
      });

      console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);

      channel.consume(queue, function(msg) {
        if (msg !== null) {
          const message = JSON.parse(msg.content.toString());
          callback(message);
          channel.ack(msg);
        }
      });
    });
  }).catch(console.warn);
}

module.exports = {
  sendMessageToQueue,
  listenForMessages
};
