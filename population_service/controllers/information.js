// attendanceController.js
const { information } = require('../sequelize');
// const rabbitmq = require('../services/rabbitmq');
const RabbitMQService = require('../services/rabbitmq');


const rabbitmq = new RabbitMQService('population');

async function GetPerson(call, callback) {
  try {
    const { identitycard,...rest } = call.request;
    // console.log("call.request",call.request)
    // console.log("call.request rest",rest)

    const [person, created] = await information.findOrCreate({
      where: { identitycard: identitycard },
      defaults: rest,
    });

    const response = {
      created: created,
      message: created ? 'Person created successfully' : 'Person already exists',
      person:person,
    };

    // await rabbitmq("population").sendToQueue(type ="create",person.toJSON()); // Gửi thông điệp tới RabbitMQ


    rabbitmq.sendMessage(person.toJSON()); // Gửi thông điệp tới RabbitMQ

    // await RabbitMQService.sendToQueue(type ="create",person.toJSON()); // Gửi thông điệp tới RabbitMQ
    
    callback(null, response);
  } catch (error) {
    callback(error, null);
  }
}


async function UpdatePerson(call, callback) {
  try {
    const { identitycard, ...rest } = call.request;
    // console.log('rest',id,...rest)
    const [person, created] = await information.findOrCreate({
      where: { identitycard: identitycard },
      defaults: rest,
    });

    if (!created) {
      Object.assign(person, rest);
      await person.save();
    }

    const response = {
      created: created,
      message: created ? 'Person created successfully' : 'Person updated successfully',
      person: person,
    };

    rabbitmq.sendMessage(person.toJSON()); // Gửi thông điệp tới RabbitMQ

    // await RabbitMQService.sendToQueue(type ="create",person.toJSON()); // Gửi thông điệp tới RabbitMQ

    callback(null, response);
  } catch (error) {
    callback(error, null);
  }
  
}



module.exports = {
  GetPerson,
  UpdatePerson,
};
