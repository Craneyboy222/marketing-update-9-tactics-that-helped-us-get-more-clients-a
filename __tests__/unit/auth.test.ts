import { login, register } from '../services/authService';
import { mockRequest, mockResponse } from '../test-utils/mocks';

describe('Authentication Unit Tests', () => {
  test('should register a new user successfully', () => {
    const req = mockRequest({ body: { username: 'testUser', password: 'Password123' } });
    const res = mockResponse();
    register(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true }));
  });

  test('should login an existing user successfully', () => {
    const req = mockRequest({ body: { username: 'testUser', password: 'Password123' } });
    const res = mockResponse();
    login(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ token: expect.any(String) }));
  });
});