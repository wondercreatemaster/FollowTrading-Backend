const express = require('express');
const AccountController = require('../controllers/account.controller');
const { validateAccount, validateAccountUpdate, validateObjectId } = require('../middleware/validation.models');

const router = express.Router();

// GET /api/v1/accounts - Get all accounts with optional query parameters
router.get('/', AccountController.getAllAccounts);

// GET /api/v1/accounts/stats - Get account statistics
router.get('/stats', AccountController.getAccountStats);

// GET /api/v1/accounts/email/:email - Get account by email
router.get('/email/:email', AccountController.getAccountByEmail);

// GET /api/v1/accounts/:id - Get account by ID
router.get('/:id', validateObjectId('id'), AccountController.getAccountById);

// POST /api/v1/accounts - Create a new account
router.post('/', validateAccount, AccountController.createAccount);

// PUT /api/v1/accounts/:id - Update account by ID
router.put('/:id', validateObjectId('id'), validateAccountUpdate, AccountController.updateAccount);

// DELETE /api/v1/accounts/:id - Delete account by ID (hard delete)
router.delete('/:id', validateObjectId('id'), AccountController.deleteAccount);

// PATCH /api/v1/accounts/:id/deactivate - Deactivate account (soft delete)
router.patch('/:id/deactivate', validateObjectId('id'), AccountController.deactivateAccount);

module.exports = router;
