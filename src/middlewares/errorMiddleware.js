import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';
import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';

export class ApiError extends Error {
  constructor(statusCode, message, isOperational = true, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.errors = errors;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = err.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR;

  if (statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    logger.error('Unhandled Exception:', err);
  }

  const errorResponse = {
    status: 'error',
    message,
    ...(err.errors && { errors: err.errors }),
    ...(env.NODE_ENV === 'development' && { stack: err.stack }),
  };

  res.status(statusCode).json(errorResponse);
};
