import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult, checkSchema } from 'express-validator';
import { Logger } from '../utils/logger';

// Database connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Logger setup
const logger = new Logger();

// Error handling middleware
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
}

// Request validation schema
const createPostSchema = {
  content: {
    in: ['body'],
    isString: true,
    errorMessage: 'Content must be a string'
  },
  scheduledTime: {
    in: ['body'],
    isISO8601: true,
    toDate: true,
    errorMessage: 'Scheduled time must be a valid ISO 8601 date'
  }
};

// Create a new post
async function createPost(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { content, scheduledTime } = req.body;

  try {
    const client = await pool.connect();
    const insertQuery = 'INSERT INTO Posts (content, scheduled_time, user_id) VALUES ($1, $2, $3) RETURNING *';
    const result = await client.query(insertQuery, [content, scheduledTime, req.user.id]);
    client.release();

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Get analytics
async function getAnalytics(req: Request, res: Response, next: NextFunction) {
  try {
    const client = await pool.connect();
    const analyticsQuery = 'SELECT * FROM PerformanceMetrics WHERE user_id = $1';
    const result = await client.query(analyticsQuery, [req.user.id]);
    client.release();
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

// Middleware for checking authentication
function authenticate(req: Request, res: Response, next: NextFunction) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Apply validation schema
function validate(schema: any) {
  return [checkSchema(schema), (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }];
}

export { createPost, getAnalytics, authenticate, validate, errorHandler };