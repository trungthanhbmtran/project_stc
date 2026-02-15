const {loadPackageDefinition,Server,ServerCredentials} = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require("path");
const {ReflectionService} = require('@grpc/reflection');
const { HealthImplementation, ServingStatusMap } =require('grpc-health-check')
const fs =require('fs')

// Resolve the Protobuf Definition
const SERVICE_PROTO = '.proto'

const packageDefinition = protoLoader.loadSync(SERVICE_PROTO, {
  enums: String,
  keepCase: true,
  oneofs: true
})

const serviceProto = loadPackageDefinition(packageDefinition);

// Service Implementation
const upload = (call, callback) => {
  let file

  call.on('data', (fileStream) => {
    if (!fileStream.file) {
      // Create the file
      file = fs.createWriteStream(`./files/${fileStream.metadata.fileName}`)
    } else {
      file.write(fileStream.file.chunk)
    }
  })

  call.on('end', () => {
    file.close()

    callback(null, {
      status: 'SUCCESS'
    })
  })
}


// Server Setup
const server = new Server()

// Add Service Implementation to Server
server.addService(serviceProto.file.FileUploadService.service, { upload })

// Start the gRPC Server
server.bindAsync('0.0.0.0:50059', ServerCredentials.createInsecure(), (err) => {
  if (err) return console.error(err)

  console.info(`gRPC Server is now listening on port 50059`)

})