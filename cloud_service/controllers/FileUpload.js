const fs = require('fs');
const path = require('path');

// async function upload(call, callback) {
//     try {
//         let file
//         call.on('data', (fileStream) => {
//             if (!fileStream.file) {
//                 // Create the file
//                 file = fs.createWriteStream(`./files/${fileStream.metadata.fileName}`)
//             } else {
//                 file.write(fileStream.file.chunk)
//             }
//         })

//         call.on('end', () => {
//             file.close()
            
//             callback(null, {
//                 status: 'SUCCESS'
//             })
//         })
//     } catch (error) {
//         console.error('Error creating User:', error);
//         callback(error);
//     }
// }

async function UploadFile(call, callback) {
    try {
        let fileBuffer = [];
        let fileName = '';
      
        call.on('data', function (chunk) {
          if (chunk.file_name) {
            fileName = chunk.file_name;
          }
          fileBuffer.push(chunk.file_chunk);
        });
      
        call.on('end', function () {
          const filePath = path.join(__dirname, 'uploads', fileName);
          fs.writeFileSync(filePath, Buffer.concat(fileBuffer));
          callback(null, { message: 'File uploaded successfully' });
        });
    } catch (error) {
        console.error('Error creating User:', error);
        callback(error);
    }
}

module.exports = {
    UploadFile,
};
