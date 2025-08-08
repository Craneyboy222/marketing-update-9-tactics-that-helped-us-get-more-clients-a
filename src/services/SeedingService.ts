import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  async seed() {
    try {
      const users = [
        { name: 'Alice', email: 'alice@example.com' },
        { name: 'Bob', email: 'bob@example.com' }
      ];
      for (const user of users) {
        await this.dbService.createUser(user);
      }
      console.log('Database seeded successfully.');
    } catch (err) {
      console.error('Seeding error:', err);
      throw err;
    }
  }
}