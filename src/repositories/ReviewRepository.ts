import { Pool } from 'pg';
import { IReview } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createReview(review: IReview): Promise<void> {
    const query = 'INSERT INTO Reviews (id, productId, userId, rating, comment) VALUES ($1, $2, $3, $4, $5) RETURNING id';
    const values = [review.id, review.productId, review.userId, review.rating, review.comment];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createReview', error);
    }
  }

  async getReviewById(id: string): Promise<IReview | null> {
    const query = 'SELECT * FROM Reviews WHERE id = $1';
    try {
      const res = await this.pool.query(query, [id]);
      return res.rows[0] || null;
    } catch (error) {
      this.handleError('getReviewById', error);
      return null;
    }
  }

  // Add additional methods as needed
}
