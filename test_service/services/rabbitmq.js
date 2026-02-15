const amqp = require("amqplib");

class RabbitMQService {
    constructor(exchangeName = "user") {
        this.exchangeName = exchangeName;
        this.connection = null;
        this.channel = null;
        this.init();
    }

    async init() {
        try {
            await this.createConnection();
            console.log('RabbitMQ connection initialized successfully');
        } catch (error) {
            console.error('Failed to initialize RabbitMQ connection', error);
        }
    }

    async createConnection(retries = 5, delay = 5000) {
        // if (!this.connection) {
        //     try {
        //       this.connection = await amqp.connect('amqp://rabbitmq');
        //     } catch (error) {
        //       console.error("Failed to create RabbitMQ connection", error);
        //       throw error;
        //     }
        //   }
        //   return this.connection;
        for (let i = 0; i < retries; i++) {
            try {
                this.connection = await amqp.connect('amqp://rabbitmq');
                return;
            } catch (error) {
                console.error(`Failed to create RabbitMQ connection. Retry ${i + 1}/${retries}`, error);
                if (i < retries - 1) {
                    await this.delay(delay);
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
            } catch (error) {
                console.error('Failed to create RabbitMQ channel', error);
                throw error;
            }
        }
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
                Buffer.from(JSON.stringify(logDetails))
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

    async closeChannel() {
        if (this.channel) {
            try {
                await this.channel.close();
                console.log('RabbitMQ channel closed successfully');
            } catch (error) {
                console.error('Failed to close RabbitMQ channel', error);
            } finally {
                this.channel = null;
            }
        }
    }


    async close() {
        await this.closeChannel();
        if (this.connection) {
            try {
                await this.connection.close();
                console.log('RabbitMQ connection closed successfully');
            } catch (error) {
                console.error('Failed to close RabbitMQ connection', error);
            } finally {
                this.connection = null;
            }
        }
    }


    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


}

module.exports = (exchangeName) => new RabbitMQService(exchangeName);
