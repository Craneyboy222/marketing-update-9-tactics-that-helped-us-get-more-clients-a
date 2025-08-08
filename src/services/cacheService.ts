import * as Redis from 'redis';

const redisClient = Redis.createClient();

export class CacheService {
  async setCache(key: string, value: string) {
    try {
      redisClient.set(key, value, (err, reply) => {
        if (err) throw new Error('Error setting cache');
        console.log('Cache set:', reply);
      });
    } catch (error) {
      console.error('Error setting cache:', error);
      throw new Error('Error setting cache');
    }
  }

  async getCache(key: string) {
    return new Promise((resolve, reject) => {
      redisClient.get(key, (err, reply) => {
        if (err) {
          console.error('Error getting cache:', err);
          return reject('Error getting cache');
        }
        resolve(reply);
      });
    });
  }
}