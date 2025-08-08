import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { getUserByEmail, saveToken, revokeToken } from '../repositories/userRepository';
import { validateLoginRequest, validateRegisterRequest } from '../validators/authValidators';
import { logger } from '../utils/logger';

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRATION = '1h';

// Error handling function
const handleAuthError = (res: Response, message: string, statusCode: number = 401) => {
  logger.error(message);
  return res.status(statusCode).json({ error: message });
};

// Generate JWT token
const generateToken = (userId: string) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
};

// Middleware to authenticate requests
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return handleAuthError(res, 'Token not provided');

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return handleAuthError(res, 'Token is invalid or expired', 403);
    req.user = user;
    next();
  });
};

// Login service
export const login = async (req: Request, res: Response) => {
  try {
    const { error } = validateLoginRequest(req.body);
    if (error) return handleAuthError(res, error.details[0].message, 400);

    const { email, password } = req.body;
    const user = await getUserByEmail(email);

    if (!user || !(await user.comparePassword(password))) {
      return handleAuthError(res, 'Invalid email or password');
    }

    const token = generateToken(user.id);
    await saveToken(user.id, token);

    res.json({ token });
  } catch (err) {
    logger.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Register service
export const register = async (req: Request, res: Response) => {
  try {
    const { error } = validateRegisterRequest(req.body);
    if (error) return handleAuthError(res, error.details[0].message, 400);

    const { email, password } = req.body;
    const user = await createUser({ email, password });

    const token = generateToken(user.id);
    await saveToken(user.id, token);

    res.status(201).json({ token });
  } catch (err) {
    logger.error('Registration error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Logout service
export const logout = async (req: Request, res: Response) => {
  try {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return handleAuthError(res, 'Token not provided');

    await revokeToken(token);
    res.status(204).send();
  } catch (err) {
    logger.error('Logout error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};