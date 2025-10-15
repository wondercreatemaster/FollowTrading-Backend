const Account = require('../models/account.model');

class AccountService {
  // Create a new account
  static async createAccount(accountData) {
    try {
      const account = new Account(accountData);
      const savedAccount = await account.save();
      return {
        success: true,
        data: savedAccount,
        message: 'Account created successfully'
      };
    } catch (error) {
      if (error.code === 11000) {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

  // Get all accounts with optional filtering and pagination
  static async getAllAccounts(options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'desc',
        isActive = null,
        search = null
      } = options;

      // Build query
      let query = {};
      
      if (isActive !== null) {
        query.isActive = isActive;
      }

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ];
      }

      // Calculate pagination
      const skip = (page - 1) * limit;
      const sortOptions = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

      // Execute query
      const [accounts, total] = await Promise.all([
        Account.find(query)
          .sort(sortOptions)
          .skip(skip)
          .limit(parseInt(limit))
          .select('-__v'),
        Account.countDocuments(query)
      ]);

      const totalPages = Math.ceil(total / limit);

      return {
        success: true,
        data: {
          accounts,
          pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalAccounts: total,
            hasNext: page < totalPages,
            hasPrev: page > 1
          }
        },
        message: 'Accounts retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get account by ID
  static async getAccountById(accountId) {
    try {
      const account = await Account.findById(accountId).select('-__v');
      
      if (!account) {
        throw new Error('Account not found');
      }

      return {
        success: true,
        data: account,
        message: 'Account retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Update account by ID
  static async updateAccount(accountId, updateData) {
    try {
      // Remove fields that shouldn't be updated
      const { _id, createdAt, __v, ...allowedUpdates } = updateData;
      
      const account = await Account.findByIdAndUpdate(
        accountId,
        allowedUpdates,
        { 
          new: true, 
          runValidators: true,
          select: '-__v'
        }
      );

      if (!account) {
        throw new Error('Account not found');
      }

      return {
        success: true,
        data: account,
        message: 'Account updated successfully'
      };
    } catch (error) {
      if (error.code === 11000) {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

  // Delete account by ID
  static async deleteAccount(accountId) {
    try {
      const account = await Account.findByIdAndDelete(accountId);
      
      if (!account) {
        throw new Error('Account not found');
      }

      return {
        success: true,
        data: null,
        message: 'Account deleted successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Soft delete (deactivate) account
  static async deactivateAccount(accountId) {
    try {
      const account = await Account.findById(accountId);
      
      if (!account) {
        throw new Error('Account not found');
      }

      await account.deactivate();

      return {
        success: true,
        data: account,
        message: 'Account deactivated successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get account statistics
  static async getAccountStats() {
    try {
      const [totalAccounts, activeAccounts, inactiveAccounts] = await Promise.all([
        Account.countDocuments(),
        Account.countDocuments({ isActive: true }),
        Account.countDocuments({ isActive: false })
      ]);

      return {
        success: true,
        data: {
          totalAccounts,
          activeAccounts,
          inactiveAccounts
        },
        message: 'Account statistics retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get account by email
  static async getAccountByEmail(email) {
    try {
      const account = await Account.findOne({ email: email.toLowerCase() }).select('-__v');
      
      if (!account) {
        throw new Error('Account not found');
      }

      return {
        success: true,
        data: account,
        message: 'Account retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AccountService;
