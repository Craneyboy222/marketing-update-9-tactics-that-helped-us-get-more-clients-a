import { Request, Response, NextFunction } from 'express';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  // Basic validation logic
  const errors = [];

  if (!req.body.email) {
    errors.push('Email is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};