import express from 'express';
import { checkAdminAuth } from '../middleware/auth';
import { body, param, validationResult } from 'express-validator';
import { createLogger } from '../util/logger';
import { handleError } from '../util/errorHandler';
import { type Request, type Response, type NextFunction } from 'express';

const router = express.Router();
const logger = createLogger('adminRoutes');

// Middleware to validate admin and log requests
router.use(checkAdminAuth);
router.use((req: Request, res: Response, next: NextFunction) => {
  logger.info(`Received ${req.method} request on ${req.url}`);
  next();
});

// Admin route to manage user profiles
router.post('/profile/:id/update', [
  param('id').isUUID().withMessage('Invalid user ID'),
  body('name').isString().optional(),
  body('email').isEmail().optional(),
  body('status').isIn(['active', 'inactive']).optional()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    // Implementation for updating user profile
    res.status(200).send('User profile updated successfully');
  } catch (error) {
    handleError(res, error);
  }
});

// Admin route for content performance tracking
router.get('/content/performance', async (req: Request, res: Response) => {
  try {
    // Implementation for fetching content performance data
    res.status(200).json({ data: 'Content performance data' });
  } catch (error) {
    handleError(res, error);
  }
});

// Admin route to handle feedback
router.get('/feedback', async (req: Request, res: Response) => {
  try {
    // Implementation for fetching feedback
    res.status(200).json({ feedback: 'List of feedback' });
  } catch (error) {
    handleError(res, error);
  }
});

// Error handling middleware
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(`Error processing request: ${err.message}`);
  res.status(500).json({ error: 'Internal Server Error' });
});

export default router;
