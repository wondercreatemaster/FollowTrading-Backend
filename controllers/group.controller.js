const GroupService = require('../services/group.service');

class GroupController {
  // Create a new group
  static async createGroup(req, res, next) {
    try {
      const result = await GroupService.createGroup(req.body);
      
      res.status(201).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all groups
  static async getAllGroups(req, res, next) {
    try {
      const options = {
        page: req.query.page,
        limit: req.query.limit,
        sortBy: req.query.sortBy,
        sortOrder: req.query.sortOrder,
        isActive: req.query.isActive !== undefined ? req.query.isActive === 'true' : null,
        accountId: req.query.accountId,
        search: req.query.search
      };

      const result = await GroupService.getAllGroups(options);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data.groups,
        pagination: result.data.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  // Get group by ID
  static async getGroupById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await GroupService.getGroupById(id);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get groups by account ID
  static async getGroupsByAccount(req, res, next) {
    try {
      const { accountId } = req.params;
      const result = await GroupService.getGroupsByAccount(accountId);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Update group by ID
  static async updateGroup(req, res, next) {
    try {
      const { id } = req.params;
      const result = await GroupService.updateGroup(id, req.body);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete group by ID
  static async deleteGroup(req, res, next) {
    try {
      const { id } = req.params;
      const result = await GroupService.deleteGroup(id);
      
      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      next(error);
    }
  }

  // Deactivate group (soft delete)
  static async deactivateGroup(req, res, next) {
    try {
      const { id } = req.params;
      const result = await GroupService.deactivateGroup(id);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get group statistics
  static async getGroupStats(req, res, next) {
    try {
      const result = await GroupService.getGroupStats();
      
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

module.exports = GroupController;
