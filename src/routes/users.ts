import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { createUser, loginUser, updateUserProfile, getUserProfile } from '../controllers/userController';
import { authenticateToken, authorizeUser } from '../middleware/authMiddleware';
import { logger } from '../utils/logger';

const router = express.Router();

// Registration Route
router.post('/register',
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      logger.error('Error in registration:', error);
      next(error);
    }
  }
);

// Login Route
router.post('/login',
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').exists().withMessage('Password is required'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const token = await loginUser(req.body);
      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error in login:', error);
      next(error);
    }
  }
);

// Get User Profile
router.get('/profile/:id', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const profile = await getUserProfile(req.params.id);
    res.status(200).json(profile);
  } catch (error) {
    logger.error('Error fetching profile:', error);
    next(error);
  }
});

// Update User Profile
router.post('/profile/:id/update',
  authenticateToken,
  authorizeUser,
  body('name').optional().isString().withMessage('Name must be a string'),
  body('bio').optional().isString().withMessage('Bio must be a string'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const updatedProfile = await updateUserProfile(req.params.id, req.body);
      res.status(200).json(updatedProfile);
    } catch (error) {
      logger.error('Error updating profile:', error);
      next(error);
    }
  }
);

export default router;
