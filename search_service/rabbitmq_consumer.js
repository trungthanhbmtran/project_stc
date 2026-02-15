const client7 = require('./config/configelastichsearch');
const { connectRabbitMQ } = require('./config/rabbitmq');

/**
 * Hàm tìm kiếm tối ưu với Elasticsearch    
 * @param {Object} call - Cuộc gọi đến gRPC chứa request từ client
 * @param {Function} callback - Callback để trả về kết quả cho client
 */
async function handleMessage(content) {
    const parsedContent = JSON.parse(content); // Parse the content to JSON
    try {
        const result = await client7.index({
            index: parsedContent.index,
            id: parsedContent.message.id,
            body: parsedContent.message
        });
        // console.log("result", result);
    } catch (error) {
        console.error('Error inserting document:', error);
    }
}

const startConsumers = async () => {
    try {
        const health = await client7.cluster.health();
        console.log('Cluster health:', health);
        connectRabbitMQ(async (connection) => {
            const channel = await connection.createChannel();
            const queues = ['employees', 'departments', 'population', 'user', 'roles', 'permissions', 'resources'];
            for (const queue of queues) {
                await channel.assertQueue(queue, { durable: false });
                console.log(` [*] Waiting for messages in ${queue}. To exit press CTRL+C`);
                channel.consume(queue, async (msg) => {
                    if (msg !== null) {
                        const secs = msg.content.toString().split('.').length - 1;
                        await handleMessage(msg.content.toString());
                        setTimeout(() => {
                            console.log(" [x] Done");
                            channel.ack(msg);
                        }, secs * 1000);
                    }
                }, { noAck: false });
            }
        });
    } catch (err) {
        console.error(err); // Changed from console.warn to console.error for better error handling
    }
}

module.exports = {
    startConsumers
}