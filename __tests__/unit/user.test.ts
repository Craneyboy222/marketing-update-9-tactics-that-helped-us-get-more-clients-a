import { getUserProfile, updateUserProfile } from '../services/userService';
import { mockRequest, mockResponse } from '../test-utils/mocks';

describe('User Unit Tests', () => {
  test('should retrieve user profile data', () => {
    const req = mockRequest({ params: { id: 'user123' } });
    const res = mockResponse();
    getUserProfile(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ id: 'user123' }));
  });

  test('should update user profile data successfully', () => {
    const req = mockRequest({ params: { id: 'user123' }, body: { bio: 'Updated bio' } });
    const res = mockResponse();
    updateUserProfile(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true }));
  });
});