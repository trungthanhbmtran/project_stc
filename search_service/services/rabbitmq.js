const amqp = require("amqplib");

class RabbitMQService {
    constructor(exchangeName = "employees") {
        this.exchangeName = exchangeName;
        this.connection = null;
        this.channel = null;
    }

    async connect() {
        try {
            await this.createConnection();
            await this.createChannel();
            console.log('RabbitMQ connection initialized successfully');
        } catch (error) {
            console.error('Failed to initialize RabbitMQ connection', error);
            throw error;
        }
    }

    async createConnection(retries = 5, delay = 5000) {
        for (let i = 0; i < retries; i++) {
            try {
                this.connection = await amqp.connect('amqp://rabbitmq');
                return;
            } catch (error) {
                console.error(`Failed to create RabbitMQ connection. Retry ${i + 1}/${retries}`, error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    }

    async createChannel() {
        if (!this.connection) {
            await this.createConnection();
        }
        if (!this.channel) {
            try {
                this.channel = await this.connection.createChannel();
                await this.channel.assertExchange(this.exchangeName, "direct", { durable: true });
            } catch (error) {
                console.error('Failed to create RabbitMQ channel', error);
                throw error;
            }
        }
    }

    serializeMessage(type, message) {
        return Buffer.from(JSON.stringify({
            index: this.exchangeName,
            message: message,
            type,
            dateTime: new Date(),
        }));
    }

    async publishMessage(routingKey, message) {
        try {
            await this.createChannel();

            await this.channel.assertExchange(this.exchangeName, "direct");

            const logDetails = {
                logType: routingKey,
                message: message,
                dateTime: new Date(),
            };
            
            await this.channel.publish(
                this.exchangeName,
                routingKey,
                this.serializeMessage(routingKey, message)
            );

            console.log(
                `The new ${routingKey} log is sent to exchange ${this.exchangeName}`
            );
        } catch (error) {
            console.error('Failed to publish message', error);
        } finally {
            if (this.channel) {
                try {
                    await this.channel.close();
                    console.log('RabbitMQ channel closed successfully');
                } catch (error) {
                    console.error('Failed to close RabbitMQ channel', error);
                }
            }
        }
    }

    async sendToQueue(type, message) {
        try {
            await this.createChannel();

            const logDetails = {
                index: this.exchangeName,
                message: message,
                type,
                dateTime: new Date(),
            };
            await this.channel.assertQueue(this.exchangeName);
            await this.channel.sendToQueue(this.exchangeName, Buffer.from(JSON.stringify(logDetails)));

            console.log(`Message sent to queue ${this.exchangeName}`);
        } catch (error) {
            console.error('Failed to send message to queue', error);
        } 
        
        // finally {
        //     if (this.channel) {
        //         try {
        //             await this.channel.close();
        //             console.log('RabbitMQ channel closed successfully');
        //         } catch (error) {
        //             console.error('Failed to close RabbitMQ channel', error);
        //         }
        //     }
        // }
    }

    async receiveMessages(queue, onMessage) {
        try {
            await this.createChannel();
            await this.channel.assertQueue(queue);

            console.log(`Waiting for messages in queue: ${queue}`);

            this.channel.consume(queue, msg => {
                if (msg !== null) {
                    const content = msg.content.toString();
                    console.log(`Received message: ${content}`);
                    onMessage(content);
                    this.channel.ack(msg);
                }
            });
        } catch (error) {
            console.error('Failed to receive messages', error);
        }
    }


    async close() {
        try {
            if (this.channel) {
                await this.channel.close();
            }
            if (this.connection) {
                await this.connection.close();
            }
            console.log('RabbitMQ connection and channel closed successfully');
        } catch (error) {
            console.error('Failed to close RabbitMQ connection and channel', error);
        }
    }

    
}

module.exports = RabbitMQService;


// class RabbitMQService {
//     constructor(host, exchangeName) {
//       this.host = host;
//       this.exchangeName = exchangeName;
//       this.connection = null;
//       this.channel = null;
//     }
  
//     async connect() {
//       try {
//         this.connection = await amqp.connect(`amqp://${this.host}`);
//         this.channel = await this.connection.createChannel();
//         await this.channel.assertExchange(this.exchangeName, 'direct', { durable: true });
//         console.log(`Kết nối RabbitMQ thành công với host: ${this.host} và exchange: ${this.exchangeName}`);
//       } catch (error) {
//         console.error('Lỗi kết nối RabbitMQ:', error);
//       }
//     }
  
//     async publish(routingKey, message) {
//       if (!this.connection || !this.channel) {
//         await this.connect();
//       }
//       this.channel.publish(this.exchangeName, routingKey, Buffer.from(JSON.stringify(message)));
//       console.log(`Published message với routing key ${routingKey}:`, message);
//     }
  
//     async subscribe(queueName, routingKey, callback) {
//       if (!this.connection || !this.channel) {
//         await this.connect();
//       }
//       await this.channel.assertQueue(queueName, { durable: true });
//       await this.channel.bindQueue(queueName, this.exchangeName, routingKey);
//       this.channel.consume(queueName, (message) => {
//         if (message) {
//           callback(message);
//           this.channel.ack(message);
//         }
//       }, { noAck: false });
//     }
//   }
  
//   module.exports = RabbitMQService;
