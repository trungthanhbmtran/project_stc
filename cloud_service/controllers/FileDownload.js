async function download(call, callback) {
  try {
    const { fileName } = call.request

    // Read the file to be sent onto a Readable stream
    const file = fs.createReadStream(`./files/${fileName}`)

    // Send contents from the file on a per chunk basis
    file.on('data', (chunk) => {
      call.write({
        chunk
      })
    })

    // Once everything from the file has been read and sent to the client, end the call
    file.on('end', () => {
      file.close()
      call.end()
    })
  } catch (error) {
    console.error('Error creating User:', error);
    callback(error);
  }
}

module.exports = {
  download
};
