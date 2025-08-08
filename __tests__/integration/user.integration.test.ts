import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  test('GET /profile/:id should return user profile', async () => {
    const response = await request(app).get('/profile/user123');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 'user123');
  });

  test('POST /profile/:id/update should update user profile', async () => {
    const response = await request(app)
      .post('/profile/user123/update')
      .send({ bio: 'Updated bio' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('success', true);
  });
});