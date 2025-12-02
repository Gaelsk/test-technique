import { createClient, RedisClientType } from 'redis';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const USE_MOCK_REDIS = process.env.USE_MOCK_REDIS === 'true';

export class MockRedis {
  private data: Map<string, string> = new Map();
  private ttl: Map<string, number> = new Map();

  async get(key: string): Promise<string | null> {
    if (this.ttl.has(key) && this.ttl.get(key)! < Date.now()) {
      this.data.delete(key);
      this.ttl.delete(key);
      return null;
    }
    return this.data.get(key) || null;
  }

  async set(key: string, value: string, options?: { EX?: number }): Promise<string> {
    this.data.set(key, value);
    
    if (options?.EX) {
      this.ttl.set(key, Date.now() + options.EX * 1000);
    }
    
    return 'OK';
  }

  async del(key: string): Promise<number> {
    const existed = this.data.has(key);
    this.data.delete(key);
    this.ttl.delete(key);
    return existed ? 1 : 0;
  }

  async exists(key: string): Promise<number> {
    if (this.ttl.has(key) && this.ttl.get(key)! < Date.now()) {
      this.data.delete(key);
      this.ttl.delete(key);
      return 0;
    }
    return this.data.has(key) ? 1 : 0;
  }

  async incr(key: string): Promise<number> {
    const current = parseInt(this.data.get(key) || '0', 10);
    const newValue = current + 1;
    this.data.set(key, newValue.toString());
    return newValue;
  }

  async expire(key: string, seconds: number): Promise<number> {
    this.ttl.set(key, Date.now() + seconds * 1000);
    return 1;
  }

  async keys(pattern: string): Promise<string[]> {
    const regex = new RegExp(pattern.replace('*', '.*'));
    return Array.from(this.data.keys()).filter(key => regex.test(key));
  }

  async getSet(key: string, value: string): Promise<string | null> {
    const oldValue = await this.get(key);
    await this.set(key, value);
    return oldValue;
  }
}

let redisClient: RedisClientType | MockRedis | undefined;

export const connectRedis = async (): Promise<void> => {
  if (USE_MOCK_REDIS) {
    console.log('📦 Using mock Redis');
    redisClient = new MockRedis();
    return;
  }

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

export const getRedis = (): RedisClientType | MockRedis => {
  if (!redisClient) {
    throw new Error('Redis not initialized. Call connectRedis() first.');
  }
  return redisClient;
};

export default redisClient;

