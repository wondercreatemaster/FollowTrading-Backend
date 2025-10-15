const AlertService = require('../services/alert.service');

class AlertController {
  // Create a new alert
  static async createAlert(req, res, next) {
    try {
      const result = await AlertService.createAlert(req.body);
      
      res.status(201).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all alerts
  static async getAllAlerts(req, res, next) {
    try {
      const options = {
        page: req.query.page,
        limit: req.query.limit,
        sortBy: req.query.sortBy,
        sortOrder: req.query.sortOrder,
        isActive: req.query.isActive !== undefined ? req.query.isActive === 'true' : null,
        groupId: req.query.groupId,
        search: req.query.search
      };

      const result = await AlertService.getAllAlerts(options);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data.alerts,
        pagination: result.data.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  // Get alert by ID
  static async getAlertById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AlertService.getAlertById(id);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get alerts by group ID
  static async getAlertsByGroup(req, res, next) {
    try {
      const { groupId } = req.params;
      const result = await AlertService.getAlertsByGroup(groupId);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Update alert by ID
  static async updateAlert(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AlertService.updateAlert(id, req.body);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete alert by ID
  static async deleteAlert(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AlertService.deleteAlert(id);
      
      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      next(error);
    }
  }

  // Deactivate alert (soft delete)
  static async deactivateAlert(req, res, next) {
    try {
      const { id } = req.params;
      const result = await AlertService.deactivateAlert(id);
      
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data
      });
    } catch (error) {
      next(error);
    }
  }

  // Get alert statistics
  static async getAlertStats(req, res, next) {
    try {
      const result = await AlertService.getAlertStats();
      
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

module.exports = AlertController;
