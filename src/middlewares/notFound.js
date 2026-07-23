import { ApiError } from './errorMiddleware.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';

export const notFoundHandler = (req, res, next) => {
  next(new ApiError(HTTP_STATUS.NOT_FOUND, `Route ${req.originalUrl} not found`));
};
