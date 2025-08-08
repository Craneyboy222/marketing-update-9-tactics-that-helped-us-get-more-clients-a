import { body, param } from 'express-validator';

export const userValidationRules = () => {
  return [
    body('email').isEmail().withMessage('Must be a valid email'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  ];
};

export const postValidationRules = () => {
  return [
    body('content').not().isEmpty().withMessage('Content cannot be empty'),
    body('scheduledDate').isISO8601().withMessage('Must be a valid date'),
  ];
};
