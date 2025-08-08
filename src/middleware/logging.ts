import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

const loggerFormat = ':method :url :status :res[content-length] - :response-time ms';

const loggingMiddleware = morgan(loggerFormat, {
  stream: {
    write: (message) => console.log(message.trim())
  }
});

export default loggingMiddleware;