const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
// const myServiceHandler = require('./handlers/myServiceHandler');
const protobuf = require('protobufjs');
const fs = require('fs-extra');


const start = performance.now();


const PROTO_PATH = path.resolve(__dirname, '../protos/service.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});

const myServiceProto = grpc.loadPackageDefinition(packageDefinition).post;

async function createStructureFromProto() {
    const baseDir = path.join(__dirname);
    try {
        const root = await protobuf.load(PROTO_PATH);
        // console.log('root',root)
        // Access nested services correctly
        const services = root.lookup('post').nested;
        // console.log('services',services)
        const serviceNames = Object.keys(services).filter(key => services[key] instanceof protobuf.Service);

        // console.log('serviceNames',  Object.keys(services));

        for (const serviceName of serviceNames) {
            const handlerName = `${serviceName.charAt(0).toLowerCase()}${serviceName.slice(1)}Handler.js`;
            const serviceFilename = `${serviceName.charAt(0).toLowerCase()}${serviceName.slice(1)}.js`;

            const service = services[serviceName];
            const rpcMethods = Object.keys(service.methods);
            console.log('rpcMethods', rpcMethods);

            const handlerContent = generateHandlerContent(serviceName, rpcMethods, serviceFilename);
            const serviceContent = generateServiceContent(rpcMethods);

            const handlerPath = path.join(baseDir, 'handlers', handlerName);
            const servicePath = path.join(baseDir, 'services', serviceFilename);

            await updateFileIfDifferent(handlerPath, handlerContent);
            await updateFileIfDifferent(servicePath, serviceContent);

            // await writeFile(handlerPath, handlerContent);
            // await writeFile(servicePath, serviceContent);
        }
    } catch (error) {
        console.error('Error creating structure:', error);
    }
}

function generateHandlerContent(serviceName, rpcMethods, serviceFilename) {
    const serviceVarName = `${serviceName.charAt(0).toLowerCase()}${serviceName.slice(1)}Service`;
    let content = `const ${serviceVarName} = require('../services/${serviceFilename.replace('.js', '')}');\n\n`;

    rpcMethods.forEach(method => {
        const methodName = `${method.charAt(0).toLowerCase()}${method.slice(1)}`;
        content += `
async function ${method}(call, callback) {
    const response = await ${serviceVarName}.${methodName}(call.request);
    callback(null, response);
}\n`;
    });

    content += `
module.exports = {
    ${rpcMethods.join(',\n    ')}
};\n`;

    return content;
}

function generateServiceContent(rpcMethods) {
    let content = '';

    rpcMethods.forEach(method => {
        const methodName = `${method.charAt(0).toLowerCase()}${method.slice(1)}`;
        content += `
async function ${methodName}(call) {
    const response = '11';
    return response;
}\n`;
    });

    content += `
module.exports = {
    ${rpcMethods.map(method => `${method.charAt(0).toLowerCase()}${method.slice(1)}`).join(',\n    ')}
};\n`;

    return content;
}

// async function writeFile(filePath, content) {
//     // console.log('filePath',filePath)
//     try {
//         await fs.mkdir(path.dirname(filePath), { recursive: true });
//         await fs.writeFile(filePath, content);
//         console.log(`File created successfully at ${filePath}`);
//     } catch (error) {
//         console.error(`Error writing file at ${filePath}:`, error);
//     }
// }

async function updateFileIfDifferent(filePath, newContent) {
    let currentContent;
    try {
        currentContent = await fs.readFile(filePath, 'utf8');
    } catch (err) {
        if (err.code === 'ENOENT') {  // File không tồn tại
            console.log(`Creating new file at ${filePath}`);
        } else {
            console.error(`Error reading file at ${filePath}:`, err);
            return;
        }
    }

    if (newContent !== currentContent) {
        await fs.writeFile(filePath, newContent);
        console.log(`Updated file at ${filePath}`);
    } else {
        console.log(`No changes for file at ${filePath}`);
    }
}


// createStructureFromProto()


// async function checkModifiedTime(directoryPath, referenceTime) {
//     try {
//         const files = await fs.readdir(directoryPath);
//         for (let file of files) {
//             const filePath = path.join(directoryPath, file);
//             const fileStat = await fs.stat(filePath);
//             if (fileStat.mtime < referenceTime) {
//                 return false;
//             }
//         }
//     } catch (error) {
//         console.error(`Error checking modification time for ${directoryPath}:`, error);
//         return false;
//     }
//     return true;
// }


async function main() {
    const handlersPath = path.join(__dirname, 'handlers');
    const handlerFiles = await fs.readdir(handlersPath);
    // // await createStructureFromProto();
    // const protoPath = path.resolve(__dirname, '../protos/service.proto');
    // const servicesPath = path.join(__dirname, 'services');



    // // Lấy thời gian chỉnh sửa cuối cùng của file proto
    // const protoStat = await fs.stat(protoPath);
    // const protoModifiedTime = protoStat.mtime;

    // // Kiểm tra các thư mục handlers và services
    // const handlersModified = await checkModifiedTime(handlersPath, protoModifiedTime);
    // const servicesModified = await checkModifiedTime(servicesPath, protoModifiedTime);
    // if (!handlersModified || !servicesModified) {
    //     console.log('Handlers or services are outdated, regenerating from proto...');
    //     await createStructureFromProto();
    // }
    const server = new grpc.Server();

    // console.log('handlerFiles',handlerFiles)

    handlerFiles.forEach(handlerFile => {
        const handler = require(path.join(handlersPath, handlerFile));
        const serviceName = handlerFile.replace('Handler.js', '');
        const service = myServiceProto[serviceName.charAt(0).toUpperCase() + serviceName.slice(1)].service;
        server.addService(service, handler);
    });

    // server.addService(myServiceProto.MyService.service, myServiceHandler);
    server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (err, port) => {
        if (err) {
            console.error('Error starting server:', err);
            return;
        }
        console.log(`Server running at http://0.0.0.0:${port}`);
    });
}
const end = performance.now();
console.log(`Execution time: ${end - start} milliseconds`);
main().catch(err => console.error('Error in main execution:', err));
