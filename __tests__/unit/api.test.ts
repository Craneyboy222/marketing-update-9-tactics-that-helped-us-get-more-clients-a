import { fetchPosts, createPost } from '../services/postService';
import { mockRequest, mockResponse } from '../test-utils/mocks';

describe('API Unit Tests', () => {
  test('should fetch posts successfully', () => {
    const req = mockRequest();
    const res = mockResponse();
    fetchPosts(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ title: expect.any(String) })]));
  });

  test('should create a new post successfully', () => {
    const req = mockRequest({ body: { content: 'New post content', hashtags: ['#test'] } });
    const res = mockResponse();
    createPost(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true }));
  });
});