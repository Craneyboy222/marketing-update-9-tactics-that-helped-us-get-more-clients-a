import { Pool } from 'pg';

export class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  protected handleError(method: string, error: any) {
    console.error(`Error in ${method}:`, error);
    throw new Error('Database operation failed');
  }

  // Add utility methods as needed
}
