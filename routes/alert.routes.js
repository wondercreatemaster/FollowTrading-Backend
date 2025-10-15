const express = require('express');
const AlertController = require('../controllers/alert.controller');
const { validateAlert, validateAlertUpdate, validateObjectId } = require('../middleware/validation.models');

const router = express.Router();

// GET /api/v1/alerts - Get all alerts with optional query parameters
router.get('/', AlertController.getAllAlerts);

// GET /api/v1/alerts/stats - Get alert statistics
router.get('/stats', AlertController.getAlertStats);

// GET /api/v1/alerts/group/:groupId - Get alerts by group ID
router.get('/group/:groupId', validateObjectId('groupId'), AlertController.getAlertsByGroup);

// GET /api/v1/alerts/:id - Get alert by ID
router.get('/:id', validateObjectId('id'), AlertController.getAlertById);

// POST /api/v1/alerts - Create a new alert
router.post('/', validateAlert, AlertController.createAlert);

// PUT /api/v1/alerts/:id - Update alert by ID
router.put('/:id', validateObjectId('id'), validateAlertUpdate, AlertController.updateAlert);

// DELETE /api/v1/alerts/:id - Delete alert by ID (hard delete)
router.delete('/:id', validateObjectId('id'), AlertController.deleteAlert);

// PATCH /api/v1/alerts/:id/deactivate - Deactivate alert (soft delete)
router.patch('/:id/deactivate', validateObjectId('id'), AlertController.deactivateAlert);

module.exports = router;
