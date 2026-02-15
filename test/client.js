const { GreeterClient } = require('./generate/chat_grpc_web_pb');
const { HelloRequest } = require('./generate/chat_pb');

const client = new GreeterClient('http://localhost:8080');

const request = new HelloRequest();
request.setName('World');

client.sayHello(request, {}, (err, response) => {
  if (err) {
    console.error('Error:', err.message || err);
  } else {
    console.log('Greeting:', response.getMessage());
  }
});