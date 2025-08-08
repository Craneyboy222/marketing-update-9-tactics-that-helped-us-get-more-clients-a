import request from 'supertest';
import app from '../src/app';
import { db } from '../src/db';

// Example integration test for user registration

describe('User Registration API', () => {
  it('should register a new user', async () => {
    const response = await request(app).post('/register').send({ username: 'newuser', email: 'new@example.com', password: 'password123' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('userId');
  });

  // Add more integration tests for other endpoints
});