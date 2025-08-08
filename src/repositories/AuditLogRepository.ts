import { Pool } from 'pg';
import { IAuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createAuditLog(log: IAuditLog): Promise<void> {
    const query = 'INSERT INTO AuditLogs (id, userId, action, timestamp) VALUES ($1, $2, $3, $4) RETURNING id';
    const values = [log.id, log.userId, log.action, log.timestamp];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createAuditLog', error);
    }
  }

  async getAuditLogsByUserId(userId: string): Promise<IAuditLog[]> {
    const query = 'SELECT * FROM AuditLogs WHERE userId = $1';
    try {
      const res = await this.pool.query(query, [userId]);
      return res.rows;
    } catch (error) {
      this.handleError('getAuditLogsByUserId', error);
      return [];
    }
  }

  // Add additional methods as needed
}
