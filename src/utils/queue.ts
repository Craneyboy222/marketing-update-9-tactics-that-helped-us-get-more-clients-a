import { Queue, Worker } from 'bullmq';
import { RedisClientType } from 'redis';
import logger from './logger';

const connection: RedisClientType = { /* Redis connection config */ };

export function createQueue(name: string): Queue {
  return new Queue(name, { connection });
}

export function processQueue(queue: Queue, handler: Function): void {
  const worker = new Worker(queue.name, async job => {
    try {
      await handler(job);
    } catch (error) {
      logger.error('Queue processing error:', error);
      throw error;
    }
  }, { connection });

  worker.on('failed', (job, err) => {
    logger.error(`Job failed ${job.id}:`, err);
  });
}