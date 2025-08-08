import { Pool } from 'pg';
import { validateData } from '../lib/validation';

export class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async query(text: string, params: any[]) {
    const client = await this.pool.connect();
    try {
      return await client.query(text, params);
    } catch (err) {
      console.error('Database query error:', err);
      throw err;
    } finally {
      client.release();
    }
  }

  async createUser(data: any) {
    validateData(data, 'UserSchema');
    const query = 'INSERT INTO Users(name, email) VALUES($1, $2) RETURNING *';
    const values = [data.name, data.email];
    return this.query(query, values);
  }

  // Additional methods for other operations
}