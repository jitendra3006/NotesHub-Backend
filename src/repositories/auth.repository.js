import { User } from '../models/User.js';

/**
 * Data-access layer for authentication. Controllers/services never touch
 * mongoose models directly — everything goes through this repository.
 */

export const findUserByEmail = (email, withPassword = false) => {
  const query = User.findOne({ email });
  return withPassword ? query.select('+password') : query;
};

export const findUserById = (id) => User.findById(id);

export const createUser = ({ name, email, password }) => User.create({ name, email, password });

export const addRefreshToken = (userId, token, expiresAt) =>
  User.findByIdAndUpdate(userId, { $push: { refreshTokens: { token, expiresAt } } }, { new: true });

export const removeRefreshToken = (userId, token) =>
  User.findByIdAndUpdate(userId, { $pull: { refreshTokens: { token } } }, { new: true });

export const clearAllRefreshTokens = (userId) =>
  User.findByIdAndUpdate(userId, { $set: { refreshTokens: [] } }, { new: true });

export const findUserByRefreshToken = (token) =>
  User.findOne({ 'refreshTokens.token': token }).select('+refreshTokens');
