import { Pool } from 'pg';
import { IOrder } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createOrder(order: IOrder): Promise<void> {
    const query = 'INSERT INTO Orders (id, userId, productId, quantity, status) VALUES ($1, $2, $3, $4, $5) RETURNING id';
    const values = [order.id, order.userId, order.productId, order.quantity, order.status];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createOrder', error);
    }
  }

  async getOrderById(id: string): Promise<IOrder | null> {
    const query = 'SELECT * FROM Orders WHERE id = $1';
    try {
      const res = await this.pool.query(query, [id]);
      return res.rows[0] || null;
    } catch (error) {
      this.handleError('getOrderById', error);
      return null;
    }
  }

  // Add additional methods as needed
}
