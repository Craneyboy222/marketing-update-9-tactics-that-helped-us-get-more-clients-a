import express from 'express';
import { body, validationResult } from 'express-validator';
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { User } from '../models/User';
import { logger } from '../utils/logger';

const router = express.Router();
const jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';
const oauthClient = new OAuth2Client(process.env.LINKEDIN_CLIENT_ID);

// Middleware for error handling
const handleErrors = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation errors: ', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /register
router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Enter a valid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ],
  handleErrors,
  async (req: express.Request, res: express.Response) => {
    const { email, password } = req.body;
    try {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        logger.warn(`Registration attempt with existing email: ${email}`);
        return res.status(409).json({ message: 'User already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ email, password: hashedPassword });

      logger.info(`User registered with email: ${email}`);
      const token = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: '1h' });
      res.status(201).json({ token, userId: user.id });
    } catch (error) {
      logger.error('Error during user registration: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// POST /login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Enter a valid email address'),
    body('password').exists().withMessage('Password is required')
  ],
  handleErrors,
  async (req: express.Request, res: express.Response) => {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        logger.warn(`Login attempt with non-existent email: ${email}`);
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        logger.warn(`Invalid password attempt for email: ${email}`);
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      logger.info(`User logged in with email: ${email}`);
      const token = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: '1h' });
      res.status(200).json({ token, userId: user.id });
    } catch (error) {
      logger.error('Error during user login: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// POST /auth/linkedin
router.post(
  '/auth/linkedin',
  [
    body('token').notEmpty().withMessage('LinkedIn token is required')
  ],
  handleErrors,
  async (req: express.Request, res: express.Response) => {
    const { token } = req.body;
    try {
      const ticket = await oauthClient.verifyIdToken({
        idToken: token,
        audience: process.env.LINKEDIN_CLIENT_ID
      });

      const payload = ticket.getPayload();
      if (!payload) {
        logger.error('Invalid LinkedIn token payload');
        return res.status(401).json({ message: 'Invalid LinkedIn token' });
      }

      const { email } = payload;
      let user = await User.findOne({ where: { email } });
      if (!user) {
        user = await User.create({ email });
        logger.info(`New user created via LinkedIn: ${email}`);
      } else {
        logger.info(`Existing user logged in via LinkedIn: ${email}`);
      }

      const jwtToken = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: '1h' });
      res.status(200).json({ token: jwtToken, userId: user.id });
    } catch (error) {
      logger.error('Error during LinkedIn authentication: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
