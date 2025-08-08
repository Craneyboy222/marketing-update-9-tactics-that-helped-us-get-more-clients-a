import { query } from './database';
import { logError } from './logger';

export const seedDatabase = async () => {
  try {
    await query('INSERT INTO Users (username, email) VALUES ($1, $2)', ['admin', 'admin@example.com']);
    await query('INSERT INTO Profiles (user_id, bio) VALUES ($1, $2)', [1, 'Administrator profile']);
    // Add other seeding operations here
  } catch (err) {
    logError(err);
    throw err;
  }
};
