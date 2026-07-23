import { catchAsync } from '../utils/catchAsync.js';
import { successResponse } from '../utils/responseFormatter.js';
import { HTTP_STATUS } from '../constants/index.js';
import { env } from '../config/env.js';
import * as authService from '../services/auth.service.js';

const REFRESH_COOKIE_PATH = '/api/v1/auth';

const refreshCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: REFRESH_COOKIE_PATH,
  maxAge: Number(env.JWT_REFRESH_EXPIRES_DAYS) * 24 * 60 * 60 * 1000,
};

const getRefreshToken = (req) => req.cookies?.[env.REFRESH_TOKEN_COOKIE_NAME] || req.body.refreshToken || null;

const sendAuthResponse = (res, statusCode, message, { user, accessToken, refreshToken }) => {
  res.cookie(env.REFRESH_TOKEN_COOKIE_NAME, refreshToken, refreshCookieOptions);
  return successResponse(res, statusCode, message, { user, accessToken });
};

export const register = catchAsync(async (req, res) => {
  const result = await authService.register(req.body);
  sendAuthResponse(res, HTTP_STATUS.CREATED, 'User registered successfully', result);
});

export const login = catchAsync(async (req, res) => {
  const result = await authService.login(req.body);
  sendAuthResponse(res, HTTP_STATUS.OK, 'Login successful', result);
});

export const refresh = catchAsync(async (req, res) => {
  const token = getRefreshToken(req);
  const result = await authService.refresh(token);
  sendAuthResponse(res, HTTP_STATUS.OK, 'Token refreshed successfully', result);
});

export const logout = catchAsync(async (req, res) => {
  const token = getRefreshToken(req);
  await authService.logout(token);
  res.clearCookie(env.REFRESH_TOKEN_COOKIE_NAME, { path: REFRESH_COOKIE_PATH });
  return successResponse(res, HTTP_STATUS.OK, 'Logout successful');
});
