import { Router } from 'express';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { successResponse } from '../utils/responseFormatter.js';
import { HTTP_STATUS } from '../constants/index.js';

const router = Router();

router.get('/', (req, res) => {
  const healthData = {
    status: 'up',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
    environment: env.NODE_ENV,
    database: {
      status: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    }
  };

  return successResponse(res, HTTP_STATUS.OK, 'Server is healthy', healthData);
});

export default router;
