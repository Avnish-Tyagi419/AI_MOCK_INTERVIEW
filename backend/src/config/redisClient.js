import { createClient } from 'redis';

const client = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'porter-flower-wiselike-41854.db.redis.io',
        port: 14970
    }
});
// redis - cli - u redis://default:69CvGY6g0MOIFIaDTV99pRcH6MgP3zSR@porter-flower-wiselike-41854.db.redis.io:14970

client.on('error', err => console.log('Redis Client Error', err));
client.on("connect", () => console.log("Redis Connected"));

await client.connect();

export default client;