import { ApiError } from './errorMiddleware.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';

/**
 * Generic Zod-based request validator.
 * Usage: router.post('/x', validate(someZodSchema), controller)
 * The schema should validate an object of shape { body, query, params }.
 */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params,
  });

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.slice(1).join('.') || issue.path.join('.'),
      message: issue.message,
    }));

    return next(new ApiError(HTTP_STATUS.BAD_REQUEST, ERROR_MESSAGES.VALIDATION_ERROR, true, errors));
  }

  if (result.data.body !== undefined) req.body = result.data.body;
  if (result.data.query !== undefined) {
    // Express 5 defines req.query as a getter-only accessor, so a plain
    // assignment throws ("Cannot set property query ... which has only
    // a getter"). Redefine the property on this request instance instead.
    Object.defineProperty(req, 'query', {
      value: result.data.query,
      writable: true,
      configurable: true,
      enumerable: true,
    });
  }
  if (result.data.params !== undefined) req.params = result.data.params;

  next();
};
