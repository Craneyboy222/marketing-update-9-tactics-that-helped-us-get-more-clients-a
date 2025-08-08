import { rest } from 'msw';

// Mock handlers for API requests
export const handlers = [
  rest.post('/register', (req, res, ctx) => {
    return res(ctx.status(201), ctx.json({ id: '123', username: 'testuser' }));
  }),
  rest.post('/login', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ token: 'abc123' }));
  }),
  rest.get('/profile/:id', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ id: req.params.id, bio: 'Test bio' }));
  }),
  // Add more handlers as needed
];