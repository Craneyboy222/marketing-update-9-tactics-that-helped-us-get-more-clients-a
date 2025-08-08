import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { UserService } from '../services/userService';
import { logger } from '../utils/logger';

class UserController {
  async getProfile(req: Request, res: Response) {
    try {
      const userId = req.params.id;
      const profile = await UserService.getProfileById(userId);
      res.status(200).json(profile);
    } catch (error) {
      logger.error('Error fetching profile:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateProfile(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const userId = req.params.id;
      const profileData = req.body;
      const updatedProfile = await UserService.updateProfile(userId, profileData);
      res.status(200).json(updatedProfile);
    } catch (error) {
      logger.error('Error updating profile:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export const userController = new UserController();