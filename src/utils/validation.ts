import * as Joi from 'joi';

export const validateUserProfile = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    name: Joi.string().min(3).required()
  });
  return schema.validate(data);
};

export const validatePostCreation = (data) => {
  const schema = Joi.object({
    content: Joi.string().min(1).required(),
    scheduledAt: Joi.date().optional()
  });
  return schema.validate(data);
};