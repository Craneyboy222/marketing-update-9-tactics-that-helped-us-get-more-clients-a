import express from 'express';
import { performance } from 'perf_hooks';

const performanceMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const start = performance.now();
  res.on('finish', () => {
    const duration = performance.now() - start;
    console.log(`Request to ${req.method} ${req.originalUrl} took ${duration} ms`);
  });
  next();
};

export default performanceMiddleware;