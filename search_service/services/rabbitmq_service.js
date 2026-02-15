// const amqp = require('amqplib/callback_api');

// class RabbitMQService {
//     constructor(url) {
//         this.url = url;
//         this.connection = null;
//         this.channel = null;
//     }

//     async connect() {
//         if (!this.connection) {
//             this.connection = await amqp.connect(this.url);
//         }
//         return this.connection;
//     }

//     async createChannel() {
//         if (!this.channel) {
//             const connection = await this.connect();
//             this.channel = await connection.createChannel();
//         }
//         return this.channel;
//     }

//     async publishMessage(exchange, msg) {
//         const channel = await this.createChannel();
//         await channel.assertExchange(exchange, 'fanout', { durable: false });
//         channel.publish(exchange, '', Buffer.from(msg));
//         console.log(" [x] Sent %s", msg);
//     }

//     async startConsumer(exchange, callback) {
//         const channel = await this.createChannel();
//         await channel.assertExchange(exchange, 'fanout', { durable: false });

//         const q = await channel.assertQueue('', { exclusive: true });
//         console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", q.queue);

//         await channel.bindQueue(q.queue, exchange, '');

//         channel.consume(q.queue, (msg) => {
//             if (msg.content) {
//                 console.log(" [x] Received %s", msg.content.toString());
//                 callback(msg.content.toString());
//             }
//         }, { noAck: true });
//     }
// }

// module.exports = RabbitMQService;

const amqp = require('amqplib/callback_api');

class RabbitMQService {
  constructor(queueName) {
    this.queueName = queueName;
  }

  connect(callback) {
    amqp.connect('amqp://rabbitmq', (error0, connection) => {
      console.log("error0",error0)
      if (error0) {
        throw error0;
      }
      connection.createChannel((error1, channel) => {
        if (error1) {
          throw error1;
        }
        callback(connection, channel);
      });
    });
  }

  sendMessage(msg) {
    this.connect((connection, channel) => {
      channel.assertQueue(this.queueName, { durable: false });
      channel.sendToQueue(this.queueName, Buffer.from(msg.toString()), { persistent: true });
      console.log(" [x] Sent '%s'", msg);
      setTimeout(() => {
        connection.close();
        process.exit(0);
      }, 500);
    });
  }

  receiveMessages() {
    this.connect((connection, channel) => {
      channel.assertQueue(this.queueName, { durable: false });
      channel.prefetch(1);
      console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", this.queueName);

      channel.consume(this.queueName, (msg) => {
        console.log("msg",msg)
        // const secs = msg.content.toString().split('.').length - 1;

        // console.log(" [x] Received %s", msg.content.toString());
        setTimeout(() => {
          console.log(" [x] Done");
          channel.ack(msg);
        }, secs * 1000);
      }, { noAck: false });
    });
  }
}

module.exports = RabbitMQService

// Usage example
// const queue = new MessageQueue('task_queue');

// // Parse command-line arguments
// const mode = process.argv[2]; // 'send' or 'receive'
// const msg = process.argv.slice(3).join(' ') || 'Hello World!';

// if (mode === 'send') {
//   queue.sendMessage(msg);
// } else if (mode === 'receive') {
//   queue.receiveMessages();
// } else {
//   console.log("Usage: node MessageQueue.js <send|receive> [message]");
// }


