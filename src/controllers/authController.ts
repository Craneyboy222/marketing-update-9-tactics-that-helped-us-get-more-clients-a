import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthService } from '../services/authService';
import { logger } from '../utils/logger';

class AuthController {
  async register(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const userData = req.body;
      const newUser = await AuthService.register(userData);
      res.status(201).json(newUser);
    } catch (error) {
      logger.error('Error during registration:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async login(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const credentials = req.body;
      const token = await AuthService.login(credentials);
      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error during login:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export const authController = new AuthController();