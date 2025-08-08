import { Review } from '../models/Review';
import { logger } from '../utils/logger';

// Review service for handling review-related operations
export class ReviewService {
  async addReview(data: Partial<Review>): Promise<Review> {
    try {
      return await Review.create(data);
    } catch (error) {
      logger.error(`Error adding review: ${error.message}`);
      throw error;
    }
  }

  async getReviews(productId: string): Promise<Review[]> {
    try {
      return await Review.findAll({ where: { productId } });
    } catch (error) {
      logger.error(`Error fetching reviews: ${error.message}`);
      throw error;
    }
  }
}