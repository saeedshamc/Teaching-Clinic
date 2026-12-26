// Next.js + Redis caching utilities
import { createClient } from 'redis';

const redis = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
let connected = false;

export async function getRedis() {
  if (!connected) {
    await redis.connect();
    connected = true;
  }
  return redis;
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const r = await getRedis();
  const data = await r.get(key);
  return data ? JSON.parse(data) : null;
}

export async function cacheSet(key: string, value: any, ttlSeconds = 300): Promise<void> {
  const r = await getRedis();
  await r.setEx(key, ttlSeconds, JSON.stringify(value));
}

export async function cacheGetOrSet<T>(key: string, fetcher: () => Promise<T>, ttl = 300): Promise<T> {
  const cached = await cacheGet<T>(key);
  if (cached !== null) return cached;
  const data = await fetcher();
  await cacheSet(key, data, ttl);
  return data;
}
