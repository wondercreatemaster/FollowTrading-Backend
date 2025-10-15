const express = require('express');
const GroupController = require('../controllers/group.controller');
const { validateGroup, validateGroupUpdate, validateObjectId } = require('../middleware/validation.models');

const router = express.Router();

// GET /api/v1/groups - Get all groups with optional query parameters
router.get('/', GroupController.getAllGroups);

// GET /api/v1/groups/stats - Get group statistics
router.get('/stats', GroupController.getGroupStats);

// GET /api/v1/groups/account/:accountId - Get groups by account ID
router.get('/account/:accountId', validateObjectId('accountId'), GroupController.getGroupsByAccount);

// GET /api/v1/groups/:id - Get group by ID
router.get('/:id', validateObjectId('id'), GroupController.getGroupById);

// POST /api/v1/groups - Create a new group
router.post('/', validateGroup, GroupController.createGroup);

// PUT /api/v1/groups/:id - Update group by ID
router.put('/:id', validateObjectId('id'), validateGroupUpdate, GroupController.updateGroup);

// DELETE /api/v1/groups/:id - Delete group by ID (hard delete)
router.delete('/:id', validateObjectId('id'), GroupController.deleteGroup);

// PATCH /api/v1/groups/:id/deactivate - Deactivate group (soft delete)
router.patch('/:id/deactivate', validateObjectId('id'), GroupController.deactivateGroup);

module.exports = router;
