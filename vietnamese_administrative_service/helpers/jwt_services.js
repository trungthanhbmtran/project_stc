const jwt = require('jsonwebtoken')
const createError = require('http-errors')
const client = require('../database/redis')
// const { REDIS_SET } = require('../Services/redis.service')

const signAccessToken = async (id_nv) =>{
    return new Promise((resolve,reject)=>{
        const payload = {
            id_nv
        }
        const secret = process.env.ACCESS_TOKEN_SECRET;
        console.log('secret',secret)
        const options = {
            expiresIn : '1w'
        }

        jwt.sign(payload,secret,options,(err,token)=>{
            if (err) reject(err)
            resolve(token)
        })
    })
}

const verifyAccessToken = (req,res,next) =>{
    // console.log('req',req.headers)
    const authHeader = req.headers['authorization'];
    // console.log("authHeader",authHeader)
    if(!authHeader){
        return next(createError.Unauthorized())
    }
    const bearerToken = authHeader.split(' ');
    const token = bearerToken[1];
    // console.log('token',bearerToken)
    //start verify token
    jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,(err,payload)=>{
        if(err){
            // if(err.name === 'JsonWebTokenError'){
            //     return next(createError.Unauthorized())
            // }
                return next(createError.Unauthorized(err.message))
        }
        // console.log('payload',payload)
        req.payload = payload
        next()
    })

}

const signRefreshToken = async (id_nv) => {
    try {
        const payload = {
            id_nv
        };
        const secret = process.env.REFRESH_TOKEN_SECRET;
        const options = {
            expiresIn: '1y'
        };

        const token = await jwt.sign(payload, secret, options);
        // Note: Using promisify here may not be necessary as the callback is not being used for the client.set function.
        client.set(id_nv.toString(), token, 'EX', 365 * 24 * 60 * 60);
        return token;
    } catch (error) {
        throw createError.InternalServerError(error.message);
    }
}

const verifyRefreshToken = (refreshToken) =>{
    // console.log('refreshToken',refreshToken)
    return new Promise((resolve, reject) => {
        jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET,(err,payload)=>{
            if(err){
                // console.log('err jwt',err)
                return reject(err)
            }
            console.log('payload',payload)
            client.get(payload.id_nv,(err,replay)=>{
               if(err){
                // console.log('err',err)
                return reject(createError.InternalServerError())
               } 
            //    console.log('replay',replay)
               if(refreshToken === replay){
                // console.log('true')
                return resolve(payload)
               }
            //    console.log('replay',replay)
               return reject(createError.Unauthorized())
            })
        })
    })
}


module.exports = {
    signAccessToken,
    verifyAccessToken,
    signRefreshToken,
    verifyRefreshToken,
}