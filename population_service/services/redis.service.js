const {promisify} = require('util');
// const {getRedis} = require("../database/init.redis")
// const { instanceConnect : redisClient} = getRedis()

const {redisClient} = require('../database/init.redis')

// const pexpire = promisify(redisClient.pexpire).bind(redisClient)
// const setnxAsync = promisify(redisClient.setnxAsync).bind(redisClient)
// const REDIS_GET = promisify(redisClient.get).bind(redisClient)
// const REDIS_EXPRIRE = promisify(redisClient.expire).bind(redisClient);
// const REDIS_TTL = promisify(redisClient.ttl).bind(redisClient);
// const REDIS_LRANGE = promisify(redisClient.lrange).bind(redisClient);
const REDIS_SET = promisify(redisClient.set).bind(redisClient);
// const REDIS_DEL = promisify(redisClient.del).bind(redisClient);

module.exports = {
    REDIS_SET
    // REDIS_GET,
    // REDIS_SET,
    // REDIS_DEL,
    // REDIS_INCR,
    // REDIS_EXPRIRE,
    // REDIS_TTL,
    // REDIS_LRANGE
}