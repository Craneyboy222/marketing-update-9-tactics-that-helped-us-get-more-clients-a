import { query } from './database';

export const runMigration = async (migrationName: string) => {
  try {
    // Mock migration logic
    console.log(`Running migration: ${migrationName}`);
    // Example migration
    await query('CREATE TABLE IF NOT EXISTS example(id SERIAL PRIMARY KEY, name VARCHAR(100))', []);
  } catch (err) {
    console.error('Migration execution error:', err);
    throw err;
  }
};