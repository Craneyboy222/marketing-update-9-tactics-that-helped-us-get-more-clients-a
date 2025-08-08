import { Pool } from 'pg';
import { ICategory } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createCategory(category: ICategory): Promise<void> {
    const query = 'INSERT INTO Categories (id, name) VALUES ($1, $2) RETURNING id';
    const values = [category.id, category.name];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createCategory', error);
    }
  }

  async getCategoryById(id: string): Promise<ICategory | null> {
    const query = 'SELECT * FROM Categories WHERE id = $1';
    try {
      const res = await this.pool.query(query, [id]);
      return res.rows[0] || null;
    } catch (error) {
      this.handleError('getCategoryById', error);
      return null;
    }
  }

  // Add additional methods as needed
}
