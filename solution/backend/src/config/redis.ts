import { createClient, RedisClientType } from 'redis';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

let redisClient: RedisClientType | undefined;

export const connectRedis = async (): Promise<void> => {
  try {
    const client = createClient({ url: REDIS_URL });
    client.on('error', (err) => console.error('Redis Client Error', err));
    await client.connect();
    redisClient = client as RedisClientType;
    console.log('✅ Redis connected');
  } catch (error) {
    console.error('❌ Redis connection error:', error);
    throw error;
  }
};

export const getRedis = (): RedisClientType => {
  if (!redisClient) {
    throw new Error('Redis not initialized. Call connectRedis() first.');
  }
  return redisClient;
};

export default redisClient;

