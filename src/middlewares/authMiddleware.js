import { ApiError } from './errorMiddleware.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';
import { verifyAccessToken } from '../utils/token.js';
import { findUserById } from '../repositories/auth.repository.js';

const extractBearerToken = (req) => {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    return header.slice('Bearer '.length).trim();
  }
  return null;
};

/**
 * Verifies the access token (Authorization: Bearer <token>) and attaches
 * the authenticated user to req.user. Use on any route that requires login.
 */
export const protect = async (req, res, next) => {
  try {
    const token = extractBearerToken(req);

    if (!token) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.MISSING_TOKEN);
    }

    let decoded;
    try {
      decoded = verifyAccessToken(token);
    } catch (error) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_TOKEN);
    }

    const user = await findUserById(decoded.sub);
    if (!user) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.UNAUTHORIZED);
    }

    req.user = { id: user._id.toString(), name: user.name, email: user.email };
    next();
  } catch (error) {
    next(error);
  }
};
