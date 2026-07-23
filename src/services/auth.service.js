import { ApiError } from '../middlewares/errorMiddleware.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';
import { env } from '../config/env.js';
import * as authRepository from '../repositories/auth.repository.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/token.js';

const REFRESH_TOKEN_TTL_MS = Number(env.JWT_REFRESH_EXPIRES_DAYS) * 24 * 60 * 60 * 1000;

/**
 * Issues a fresh access/refresh token pair for a user and persists the
 * refresh token so it can be revoked later (logout / rotation).
 */
const issueTokens = async (user) => {
  const payload = { sub: user._id.toString() };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);

  await authRepository.addRefreshToken(user._id, refreshToken, expiresAt);

  return { accessToken, refreshToken };
};

export const register = async ({ name, email, password }) => {
  const existingUser = await authRepository.findUserByEmail(email);
  if (existingUser) {
    throw new ApiError(HTTP_STATUS.CONFLICT, ERROR_MESSAGES.EMAIL_IN_USE);
  }

  const user = await authRepository.createUser({ name, email, password });
  const tokens = await issueTokens(user);

  return { user, ...tokens };
};

export const login = async ({ email, password }) => {
  const user = await authRepository.findUserByEmail(email, true);

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  const tokens = await issueTokens(user);

  return { user, ...tokens };
};

export const refresh = async (token) => {
  if (!token) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.MISSING_TOKEN);
  }

  let decoded;
  try {
    decoded = verifyRefreshToken(token);
  } catch (error) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_TOKEN);
  }

  const user = await authRepository.findUserByRefreshToken(token);
  if (!user || user._id.toString() !== decoded.sub) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, ERROR_MESSAGES.INVALID_TOKEN);
  }

  // Rotate: invalidate the used refresh token and issue a new pair.
  await authRepository.removeRefreshToken(user._id, token);
  const tokens = await issueTokens(user);

  return { user, ...tokens };
};

export const logout = async (token) => {
  if (!token) return;

  const user = await authRepository.findUserByRefreshToken(token);
  if (user) {
    await authRepository.removeRefreshToken(user._id, token);
  }
};
