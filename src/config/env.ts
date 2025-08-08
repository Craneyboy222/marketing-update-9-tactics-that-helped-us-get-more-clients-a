import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterpriseapp';
export const LINKEDIN_CLIENT_ID = process.env.LINKEDIN_CLIENT_ID || 'your-client-id';
export const LINKEDIN_CLIENT_SECRET = process.env.LINKEDIN_CLIENT_SECRET || 'your-client-secret';
export const JWT_SECRET = process.env.JWT_SECRET || 'your-jwt-secret';
export const AWS_REGION = process.env.AWS_REGION || 'us-east-1';
