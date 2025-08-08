import { Pool } from 'pg';
import logger from './logger';

const pool = new Pool({
  max: 20,
  connectionString: process.env.DATABASE_URL,
  idleTimeoutMillis: 30000
});

pool.on('connect', () => {
  logger.info('New client connected to the database');
});

pool.on('remove', () => {
  logger.info('Client removed');
});

export default pool;
