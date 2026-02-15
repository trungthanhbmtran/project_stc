const amqp = require('amqplib/callback_api');

const connectRabbitMQ = (callback) => {
    amqp.connect('amqp://rabbitmq', (error0, connection) => {
        if (error0) throw error0;
        callback(connection);
    });
};

module.exports = {
    connectRabbitMQ
};