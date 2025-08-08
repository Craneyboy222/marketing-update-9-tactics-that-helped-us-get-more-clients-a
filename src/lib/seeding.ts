import { seedDatabase } from '../utils/seeding';

export const runSeeding = async () => {
  try {
    await seedDatabase();
    console.log('Database seeding completed successfully.');
  } catch (err) {
    console.error('Seeding failed:', err);
    throw err;
  }
};
