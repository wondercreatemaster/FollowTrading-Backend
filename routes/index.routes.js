const express = require('express');
const config = require('../config/config');

const router = express.Router();

// Import all route modules
const accountRoutes = require('./account.routes');
const groupRoutes = require('./group.routes');
const alertRoutes = require('./alert.routes');

// Mount routes with API versioning
router.use(`/api/${config.apiVersion}/accounts`, accountRoutes);
router.use(`/api/${config.apiVersion}/groups`, groupRoutes);
router.use(`/api/${config.apiVersion}/alerts`, alertRoutes);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    version: config.apiVersion
  });
});

// API info route
router.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    version: config.apiVersion,
    endpoints: {
      accounts: `/api/${config.apiVersion}/accounts`,
      groups: `/api/${config.apiVersion}/groups`,
      alerts: `/api/${config.apiVersion}/alerts`,
      health: '/health'
    }
  });
});

module.exports = router;
