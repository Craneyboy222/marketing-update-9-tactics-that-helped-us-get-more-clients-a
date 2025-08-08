import { Category } from '../models/Category';
import { logger } from '../utils/logger';

// Category service for handling category-related operations
export class CategoryService {
  async createCategory(data: Partial<Category>): Promise<Category> {
    try {
      return await Category.create(data);
    } catch (error) {
      logger.error(`Error creating category: ${error.message}`);
      throw error;
    }
  }

  async getCategory(categoryId: string): Promise<Category> {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        throw new Error('Category not found');
      }
      return category;
    } catch (error) {
      logger.error(`Error fetching category: ${error.message}`);
      throw error;
    }
  }
}