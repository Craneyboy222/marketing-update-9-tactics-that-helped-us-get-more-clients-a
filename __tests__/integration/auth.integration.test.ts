import request from 'supertest';
import app from '../app';

describe('Auth Integration Tests', () => {
  test('POST /register should create a new user', async () => {
    const response = await request(app)
      .post('/register')
      .send({ username: 'testUser', password: 'Password123' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('success', true);
  });

  test('POST /login should authenticate a user', async () => {
    const response = await request(app)
      .post('/login')
      .send({ username: 'testUser', password: 'Password123' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});