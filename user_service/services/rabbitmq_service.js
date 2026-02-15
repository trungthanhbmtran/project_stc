const amqp = require('amqplib/callback_api');

class RabbitMQService {
  constructor() {
    this.connection = null;
    this.channel = null;
  }

  async connect() {
    if (this.connection && this.channel) return;

    return new Promise((resolve, reject) => {
      amqp.connect('amqp://rabbitmq', (error0, connection) => {
        if (error0) {
          reject(error0);
          return;
        }
        this.connection = connection;
        connection.createChannel((error1, channel) => {
          if (error1) {
            reject(error1);
            return;
          }
          this.channel = channel;
          resolve();
        });
      });
    });
  }

  async sendMessage(queueName, msg) {
    await this.connect();
    
    const logDetails = {
      index: queueName,
      message: msg ,
      type: "created",
      dateTime: new Date(),
    };

    this.channel.assertQueue(queueName, { durable: false });
    this.channel.sendToQueue(queueName, Buffer.from(JSON.stringify(logDetails)), { persistent: true });
    console.log(" [x] Sent '%s' to queue '%s'", msg, queueName);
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

module.exports = new RabbitMQService();
