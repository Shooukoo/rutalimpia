const Redis = require('ioredis');
const redis = new Redis();

async function run() {
    const keys = await redis.keys('vehicle:*');
    if (keys.length > 0) {
        await redis.del(...keys);
        console.log('Deleted keys:', keys);
    } else {
        console.log('No keys found');
    }
    process.exit(0);
}

run().catch(console.error);
