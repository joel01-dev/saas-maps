import { Redis } from 'ioredis';

let redisClient: Redis | null = null;

export async function initRedis() {
  const url = process.env.REDIS_URL;
  if (!url) return;
  
  try {
    redisClient = new Redis(url);
    redisClient.on('error', (err) => console.error('Redis error:', err));
  } catch (error) {
    console.error('Redis connection failed:', error);
  }
}

export const redis = {
  get: async (key: string) => redisClient?.get(key),
  set: async (key: string, value: string, mode?: string, expiry?: number) => 
    expiry ? redisClient?.set(key, value, mode as any, expiry) : redisClient?.set(key, value, mode as any),
  del: async (key: string) => redisClient?.del(key),
  incr: async (key: string) => redisClient?.incr(key),
};