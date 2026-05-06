import redis, { RedisClient } from 'redis';
import dotenv from 'dotenv';
import logger from '../utils/logger';

dotenv.config();

const client: RedisClient = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  password: process.env.REDIS_PASSWORD,
  db: parseInt(process.env.REDIS_DB || '0'),
});

client.on('error', (err) => {
  logger.error('Redis error', { error: err.message });
});

client.on('connect', () => {
  logger.info('Redis connection established');
});

client.on('ready', () => {
  logger.info('Redis is ready');
});

client.on('reconnecting', () => {
  logger.warn('Redis reconnecting');
});

export const setCache = (key: string, value: any, ttl?: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    const serialized = JSON.stringify(value);
    if (ttl) {
      client.setex(key, ttl, serialized, (err) => {
        if (err) reject(err);
        else resolve();
      });
    } else {
      client.set(key, serialized, (err) => {
        if (err) reject(err);
        else resolve();
      });
    }
  });
};

export const getCache = (key: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    client.get(key, (err, data) => {
      if (err) reject(err);
      else resolve(data ? JSON.parse(data) : null);
    });
  });
};

export const deleteCache = (key: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    client.del(key, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

export const flushCache = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    client.flushdb((err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

export default client;
