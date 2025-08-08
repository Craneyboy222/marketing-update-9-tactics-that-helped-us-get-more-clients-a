import { Pool } from 'pg';
import { IProduct } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createProduct(product: IProduct): Promise<void> {
    const query = 'INSERT INTO Products (id, name, description, price) VALUES ($1, $2, $3, $4) RETURNING id';
    const values = [product.id, product.name, product.description, product.price];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createProduct', error);
    }
  }

  async getProductById(id: string): Promise<IProduct | null> {
    const query = 'SELECT * FROM Products WHERE id = $1';
    try {
      const res = await this.pool.query(query, [id]);
      return res.rows[0] || null;
    } catch (error) {
      this.handleError('getProductById', error);
      return null;
    }
  }

  // Add additional methods as needed
}
