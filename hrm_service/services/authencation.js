function authenticate(call, callback) {
    const token = call.metadata.get('authorization')[0];
    // ... Validate the token here (e.g., using JWT)
    if (token && token === 'your-secret-token') {
        callback(null, true);
    } else {
        callback({code: grpc.status.UNAUTHENTICATED, message: 'Unauthorized'});
    }
}


module.exports = authenticate