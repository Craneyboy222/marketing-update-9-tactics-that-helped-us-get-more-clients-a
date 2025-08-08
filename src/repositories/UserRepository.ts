import { Pool } from 'pg';
import { IUser } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createUser(user: IUser): Promise<void> {
    const query = 'INSERT INTO Users (id, username, email, password) VALUES ($1, $2, $3, $4) RETURNING id';
    const values = [user.id, user.username, user.email, user.password];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createUser', error);
    }
  }

  async getUserById(id: string): Promise<IUser | null> {
    const query = 'SELECT * FROM Users WHERE id = $1';
    try {
      const res = await this.pool.query(query, [id]);
      return res.rows[0] || null;
    } catch (error) {
      this.handleError('getUserById', error);
      return null;
    }
  }

  // Add additional methods as needed
}
