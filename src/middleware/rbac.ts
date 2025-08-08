import { Request, Response, NextFunction } from 'express';
import { Role } from '../types/auth';

export const checkRole = (role: Role) => (req: Request, res: Response, next: NextFunction) => {
  if (req.user.role !== role) {
    return res.status(403).json({ message: 'Access Denied: Insufficient role' });
  }
  next();
};