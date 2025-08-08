import { db } from '../src/db';

export const createTestUser = async () => {
  return await db.User.create({ username: 'testuser', email: 'testuser@example.com', password: 'password123' });
};

// Add more helper functions as needed