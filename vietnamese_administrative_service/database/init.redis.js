'use strict'

const redis = require('redis')

// const client = redis.createClient({
//     host,
//     port,
//     password,
//     username
// })

let client = {},statusConnectRedis = {
    CONNECT : 'connect ',
    END : 'end',
    RECONNECT : "reconnecting",
    ERROR : "error"
},connectionTimeout

const REDIS_CONNECT_TIMEOUT = 10000, REDIS_CONNECT_MESSAGE ={
    code : -99,
    message : {
        vn  : "Redis loi roi ",
        en : "Services connection error"
    }
}

const handleTimeoutError = () =>{
    // connectionTimeout = setTimeout(() =>{
    //     throw new Redis()
    // },REDIS_CONNECT_TIMEOUT)
}


const handleEventConnect = (connectionRedis) =>{
    connectionRedis.on(statusConnectRedis.CONNECT, () =>{
        console.log(`connection redis success `)
        clearTimeout(connectionTimeout)
    })

    connectionRedis.on(statusConnectRedis.END, () =>{
        console.log(`connection redis disconnected `)
        //connect retry
        handleTimeoutError()
    })

    connectionRedis.on(statusConnectRedis.RECONNECT, () =>{
        console.log(`connection redis reconnecting `)
        clearTimeout(connectionTimeout)
    })

    connectionRedis.on(statusConnectRedis.ERROR, (err) =>{
        console.log(`connection redis  error : ${err} `)
        handleTimeoutError()
    })
}

const initRedis = () => {
    const instanceRedis = redis.createClient()
    client.instanceConnect = instanceRedis
    handleEventConnect({connectionRedis : instanceRedis})
}

const getRedis = () => client

const closeRedis = () =>{

}

module.exports ={
    initRedis,
    getRedis,
    closeRedis
}