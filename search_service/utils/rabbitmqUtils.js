// const amqp = require('amqplib/callback_api');

// let connection = null;

// function connectRabbitMQ() {
//   return new Promise((resolve, reject) => {
//     if (connection) {
//       resolve(connection);
//       return;
//     }

//     amqp.connect('amqp://rabbitmq', function(error0, conn) {
//       if (error0) {
//         reject(error0);
//       } else {
//         connection = conn;
//         resolve(connection);
//       }
//     });
//   });
// }

// function sendMessageToQueue(queue, message) {
//   return connectRabbitMQ().then((connection) => {
//     return new Promise((resolve, reject) => {
//       connection.createChannel(function(error1, channel) {
//         if (error1) {
//           reject(error1);
//           return;
//         }

//         channel.assertQueue(queue, {
//           durable: false
//         });

//         channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
//         console.log(" [x] Sent %s", message);
//         resolve();
//       });
//     });
//   });
// }

// function listenForMessages(queue, callback) {
//   connectRabbitMQ().then((connection) => {
//     connection.createChannel(function(error1, channel) {
//       if (error1) {
//         throw error1;
//       }

//       channel.assertQueue(queue, {
//         durable: false
//       });

//       console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);

//       channel.consume(queue, function(msg) {
//         if (msg !== null) {
//           const message = JSON.parse(msg.content.toString());
//           callback(message);
//           channel.ack(msg);
//         }
//       });
//     });
//   }).catch(console.warn);
// }

// module.exports = {
//   sendMessageToQueue,
//   listenForMessages
// };


const amqp = require('amqplib');

class RabbitMQService {
  constructor() {
    this.connection = null;
    this.channel = null;
  }

  async connect() {
    if (this.connection) {
      return this.connection;
    }

    try {
      this.connection = await amqp.connect('amqp://rabbitmq');
      this.channel = await this.connection.createChannel();
      return this.connection;
    } catch (error) {
      console.error('Failed to connect to RabbitMQ:', error);
      throw error;
    }
  }

  async assertQueue(queue) {
    try {
      await this.connect();
      await this.channel.assertQueue(queue, { durable: false });
    } catch (error) {
      console.error('Failed to assert queue:', error);
      throw error;
    }
  }

  async sendMessageToQueue(queue, message) {
    try {
      await this.assertQueue(queue);
      this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
      console.log(" [x] Sent %s", message);
    } catch (error) {
      console.error('Failed to send message to queue:', error);
      throw error;
    }
  }

  async listenForMessages(queue, callback) {
    try {
      await this.assertQueue(queue);
      console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);

      this.channel.consume(queue, (msg) => {
        if (msg !== null) {
          const message = JSON.parse(msg.content.toString());
          callback(message);
          this.channel.ack(msg);
        }
      }, { noAck: false });
    } catch (error) {
      console.error('Failed to listen for messages:', error);
      throw error;
    }
  }

  async closeConnection() {
    try {
      if (this.channel) {
        await this.channel.close();
      }
      if (this.connection) {
        await this.connection.close();
      }
    } catch (error) {
      console.error('Failed to close RabbitMQ connection:', error);
    }
  }
}

module.exports = new RabbitMQService();