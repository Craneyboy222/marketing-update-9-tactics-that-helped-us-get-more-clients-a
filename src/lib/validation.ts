import Joi from 'joi';

const schemas = {
  UserSchema: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
  }),
  // Define other schemas as needed
};

export const validateData = (data: any, schemaName: string) => {
  const schema = schemas[schemaName];
  if (!schema) throw new Error('Schema not found');
  const { error } = schema.validate(data);
  if (error) throw error;
};