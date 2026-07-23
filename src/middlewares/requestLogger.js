import crypto from 'crypto';
import morgan from 'morgan';
import { env } from '../config/env.js';

export const requestIdMiddleware = (req, res, next) => {
  req.id = req.headers['x-request-id'] || crypto.randomUUID();
  res.setHeader('x-request-id', req.id);
  next();
};

morgan.token('id', (req) => req.id);

export const requestLogger = env.NODE_ENV === 'development' 
  ? morgan('dev') 
  : morgan(':id :method :url :status :res[content-length] - :response-time ms');
