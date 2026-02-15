const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const orderPackageDefinition = protoLoader.loadSync('order.proto', {});
const orderPackage = grpc.loadPackageDefinition(orderPackageDefinition).order;
const orderClient = new orderPackage.OrderService('localhost:50051', grpc.credentials.createInsecure());

const departmentPackageDefinition = protoLoader.loadSync('department.proto', {});
const departmentPackage = grpc.loadPackageDefinition(departmentPackageDefinition).department;
const departmentClient = new departmentPackage.DepartmentService('localhost:50052', grpc.credentials.createInsecure());

const orderRequest = { id: '123', product: 'Example Product', quantity: 1 };
const departmentRequest = { id: '456' };

orderClient.CreateOrder(orderRequest, (error, response) => {
  if (error) {
    console.error('Order Error:', error);
  } else {
    console.log('Order Response:', response);
  }
});

departmentClient.GetDepartment(departmentRequest, (error, response) => {
  if (error) {
    console.error('Department Error:', error);
  } else {
    console.log('Department Response:', response);
  }
});
