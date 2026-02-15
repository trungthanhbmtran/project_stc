// authMiddleware.js

// const jwt = require('jsonwebtoken');

// function authenticateJWT(req, res, next) {
//     const authHeader = req.headers.authorization;

//     if (authHeader) {
//         const token = authHeader.split(' ')[1];

//         jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
//             if (err) {
//                 return res.status(403).json({ message: 'Token is not valid' });
//             }

//             req.user = user;
//             next();
//         });
//     } else {
//         res.status(401).json({ message: 'Unauthorized' });
//     }
// }

// module.exports = authenticateJWT;

function authenticate(call, callback) {
    const token = call.metadata.get('authorization')[0]; // Get the JWT from the metadata
  
    if (!token) {
      return callback({ code: grpc.status.UNAUTHENTICATED, message: 'Missing Authorization header' });
    }
  
    const parts = token.split(' '); // Expect "Bearer [token]" format
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return callback({ code: grpc.status.UNAUTHENTICATED, message: 'Invalid Authorization format' });
    }
  
    const bearerToken = parts[1]; 
  
    try {
      // Validate the JWT 
      const decoded = jwt.verify(bearerToken, 'your-secret-key'); // Replace with your actual secret key
      
      // Access user data from the token payload (if needed)
      // const userId = decoded.userId; 
      // const roles = decoded.roles; 
  
      // Authentication successful
      callback(null, true);
    } catch (err) {
      // Invalid token, authentication failure
      callback({ code: grpc.status.UNAUTHENTICATED, message: 'Invalid token' });
    }
  }

module.exports = authenticate
