import { Pool } from 'pg';
import { INotification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createNotification(notification: INotification): Promise<void> {
    const query = 'INSERT INTO Notifications (id, userId, message, read) VALUES ($1, $2, $3, $4) RETURNING id';
    const values = [notification.id, notification.userId, notification.message, notification.read];
    try {
      await this.pool.query(query, values);
    } catch (error) {
      this.handleError('createNotification', error);
    }
  }

  async getNotificationsByUserId(userId: string): Promise<INotification[]> {
    const query = 'SELECT * FROM Notifications WHERE userId = $1';
    try {
      const res = await this.pool.query(query, [userId]);
      return res.rows;
    } catch (error) {
      this.handleError('getNotificationsByUserId', error);
      return [];
    }
  }

  // Add additional methods as needed
}
