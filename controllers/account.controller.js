const AccountService = require('../services/account.service');

class AccountController {
  // Create a new account
  static async createAccount(req, res, next) {
    try {
      const result = await AccountService.createAccount(req.body);
      
      res.status(201).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all accounts
  static async getAllAccounts(req, res, next) {
    try {
      const options = {
        page: req.query.page,
        limit: req.query.limit,
        sortBy: req.query.sortBy,
        sortOrder: req.query.sortOrder,
        isActive: req.query.isActive !== undefined ? req.query.isActive === 'true' : null,
        search: req.query.search
      };

      const result = await AccountService.getAllAccounts(options);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data.accounts,
        pagination: result.data.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  // Get account by ID
  static async getAccountById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AccountService.getAccountById(id);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get account by email
  static async getAccountByEmail(req, res, next) {
    try {
      const { email } = req.params;
      const result = await AccountService.getAccountByEmail(email);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Update account by ID
  static async updateAccount(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AccountService.updateAccount(id, req.body);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete account by ID
  static async deleteAccount(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AccountService.deleteAccount(id);
      
      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      next(error);
    }
  }

  // Deactivate account (soft delete)
  static async deactivateAccount(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AccountService.deactivateAccount(id);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get account statistics
  static async getAccountStats(req, res, next) {
    try {
      const result = await AccountService.getAccountStats();
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AccountController;
