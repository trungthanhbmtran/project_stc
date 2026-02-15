const amqp = require('amqplib/callback_api');

class RabbitMQService {
  constructor(queueName) {
    this.queueName = queueName;
  }

  connect(callback) {
    amqp.connect('amqp://rabbitmq', (error0, connection) => {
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
      
      const logDetails = {
        index: this.queueName,
        message: msg,
        type : "created",
        dateTime: new Date(),
    };
      channel.assertQueue(this.queueName, { durable: false });
      channel.sendToQueue(this.queueName, Buffer.from(JSON.stringify(logDetails)), { persistent: true });
      console.log(" [x] Sent '%s'", msg);
      setTimeout(() => {
        connection.close();
        // process.exit(0);
      }, 500);
    });
  }

  receiveMessages() {
    this.connect((connection, channel) => {
      channel.assertQueue(this.queueName, { durable: false });
      channel.prefetch(1);
      console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", this.queueName);

      channel.consume(this.queueName, (msg) => {
        const secs = msg.content.toString().split('.').length - 1;

        console.log(" [x] Received %s", msg.content.toString());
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
