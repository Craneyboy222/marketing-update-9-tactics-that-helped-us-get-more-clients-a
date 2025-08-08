import { query } from './database';
import { logError } from './logger';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS Users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`);

    await query(`CREATE TABLE IF NOT EXISTS Profiles (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES Users(id),
      bio TEXT,
      avatar_url VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`);

    // Add other table creation queries here

  } catch (err) {
    logError(err);
    throw err;
  }
};
