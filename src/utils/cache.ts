import NodeCache from 'node-cache';
import logger from './logger';

const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 });

export function setCache(key: string, value: any): void {
  try {
    cache.set(key, value);
  } catch (error) {
    logger.error('Failed to set cache:', error);
    throw new Error('Cache set operation failed.');
  }
}

export function getCache(key: string): any {
  try {
    return cache.get(key);
  } catch (error) {
    logger.error('Failed to get cache:', error);
    throw new Error('Cache get operation failed.');
  }
}

export function deleteCache(key: string): void {
  try {
    cache.del(key);
  } catch (error) {
    logger.error('Failed to delete cache:', error);
    throw new Error('Cache delete operation failed.');
  }
}