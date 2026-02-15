const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const fs = require('fs');
const path = require('path');

const PROTO_PATH = path.join(__dirname, 'file.proto');
const uploadDir = path.join(__dirname, 'uploads');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const fileuploadProto = grpc.loadPackageDefinition(packageDefinition).fileupload;

const uploadFile = (call, callback) => {
  const chunks = [];
  let filename = '';

  call.on('data', (chunk) => {
    chunks.push(chunk.data);
    filename = chunk.filename;
  });

  call.on('end', () => {
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, Buffer.concat(chunks));
    callback(null, { message: 'File uploaded successfully', success: true });
  });
};

const downloadFile = (call) => {
  const filename = call.request.filename;
  const filePath = path.join(uploadDir, filename);

  if (fs.existsSync(filePath)) {
    const readStream = fs.createReadStream(filePath);
    readStream.on('data', (chunk) => {
      call.write({ data: chunk, filename });
    });
    readStream.on('end', () => call.end());
  } else {
    call.end();
  }
};

const server = new grpc.Server();
server.addService(fileuploadProto.FileUpload.service, { uploadFile, downloadFile });

const PORT = process.env.PORT || 50059;
server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
