import { Client } from 'pg';
import { DATABASE_URL } from './env';

const client = new Client({ connectionString: DATABASE_URL });

const runSeeding = async () => {
  try {
    await client.connect();
    console.log('Running database seeding');
    // Placeholder for seeding logic
    // Example: await client.query('SQL SEEDING SCRIPT');
    console.log('Database seeding completed successfully');
  } catch (err) {
    console.error('Seeding failed', err);
  } finally {
    await client.end();
  }
};

runSeeding().catch(console.error);
