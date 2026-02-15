const amqp = require('amqplib');
const nodemailer = require('nodemailer');
const twilio = require('twilio');

// Configuration
const RABBITMQ_URL = 'amqp://localhost';
const EMAIL_CONFIG = {
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your_email',
    pass: 'your_password'
  }
};
const TWILIO_SID = 'ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
const TWILIO_AUTH_TOKEN = 'your_auth_token';

// Helper functions
const createEmailTransporter = () => {
  return nodemailer.createTransport(EMAIL_CONFIG);
};

const createTwilioClient = () => {
  return twilio(TWILIO_SID, TWILIO_AUTH_TOKEN);
};

// RabbitMQ connection
async function connectToRabbitMQ() {
  const connection = await amqp.connect(RABBITMQ_URL);
  const channel = await connection.createChannel();
  await channel.assertQueue('notifications', { durable: true });
  return { channel, connection };
}

// Notification processing
async function processNotification(notification, channel) {
  try {
    switch (notification.type) {
      case 'email':
        const emailTransporter = createEmailTransporter();
        await emailTransporter.sendMail({
          from: 'noreply@example.com',
          to: notification.recipient,
          subject: notification.subject,
          html: notification.message
        });
        break;
      case 'sms':
        const twilioClient = createTwilioClient();
        await twilioClient.messages.create({
          body: notification.message,
          from: '+11234567890', // Your Twilio phone number
          to: notification.recipient
        });
        break;
      default:
        console.warn(`Unsupported notification type: ${notification.type}`);
    }
    channel.ack(msg);
  } catch (error) {
    console.error(`Error processing notification: ${error.message}`);
    channel.nack(msg);
  }
}

// Consume notifications from RabbitMQ
async function consumeNotifications() {
  const { channel, connection } = await connectToRabbitMQ();

  channel.consume('notifications', async (msg) => {
    const notification = JSON.parse(msg.content.toString());
    console.log(`Received notification: ${JSON.stringify(notification)}`);

    await processNotification(notification, channel);
  });

  process.on('SIGINT', () => {
    connection.close();
    console.log('Connection closed.');
    process.exit(0);
  });
}

// Start consuming notifications
consumeNotifications();