import { runMigration } from '../lib/migrations';

export class MigrationService {
  async runMigrations() {
    try {
      await runMigration('initial_setup');
      console.log('Migrations were successfully applied.');
    } catch (err) {
      console.error('Migration error:', err);
      throw err;
    }
  }
}