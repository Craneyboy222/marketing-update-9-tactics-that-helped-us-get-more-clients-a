import { db } from '../src/db';
import { User, Profile, Post, Connection, Message, Hashtag, PerformanceMetric, Feedback } from '../src/models';

// Example unit test for User table

describe('User Table', () => {
  it('should create a new user', async () => {
    const user = await db.User.create({ username: 'testuser', email: 'test@example.com' });
    expect(user).toHaveProperty('id');
    expect(user.username).toBe('testuser');
  });

  it('should not allow duplicate emails', async () => {
    expect.assertions(1);
    try {
      await db.User.create({ username: 'testuser2', email: 'test@example.com' });
    } catch (e) {
      expect(e.message).toMatch(/duplicate key value violates unique constraint/);
    }
  });

  // Add more unit tests for other operations
});