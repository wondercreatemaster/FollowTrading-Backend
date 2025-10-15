const Alert = require('../models/alert.model');
const Group = require('../models/group.model');

class AlertService {
  // Create a new alert
  static async createAlert(alertData) {
    try {
      // Verify that the group exists
      const group = await Group.findById(alertData.groupId);
      if (!group) {
        throw new Error('Group not found');
      }

      const alert = new Alert(alertData);
      const savedAlert = await alert.save();
      
      // Populate the group reference
      await savedAlert.populate('groupId', 'name accountId');
      
      return {
        success: true,
        data: savedAlert,
        message: 'Alert created successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get all alerts with optional filtering and pagination
  static async getAllAlerts(options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'desc',
        isActive = null,
        groupId = null,
        search = null
      } = options;

      // Build query
      let query = {};
      
      if (isActive !== null) {
        query.isActive = isActive;
      }

      if (groupId) {
        query.groupId = groupId;
      }

      if (search) {
        query.name = { $regex: search, $options: 'i' };
      }

      // Calculate pagination
      const skip = (page - 1) * limit;
      const sortOptions = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

      // Execute query with population
      const [alerts, total] = await Promise.all([
        Alert.find(query)
          .populate({
            path: 'groupId',
            select: 'name accountId',
            populate: {
              path: 'accountId',
              select: 'name email'
            }
          })
          .sort(sortOptions)
          .skip(skip)
          .limit(parseInt(limit))
          .select('-__v'),
        Alert.countDocuments(query)
      ]);

      const totalPages = Math.ceil(total / limit);

      return {
        success: true,
        data: {
          alerts,
          pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalAlerts: total,
            hasNext: page < totalPages,
            hasPrev: page > 1
          }
        },
        message: 'Alerts retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get alert by ID
  static async getAlertById(alertId) {
    try {
      const alert = await Alert.findById(alertId)
        .populate({
          path: 'groupId',
          select: 'name accountId',
          populate: {
            path: 'accountId',
            select: 'name email'
          }
        })
        .select('-__v');
      
      if (!alert) {
        throw new Error('Alert not found');
      }

      return {
        success: true,
        data: alert,
        message: 'Alert retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get alerts by group ID
  static async getAlertsByGroup(groupId) {
    try {
      // Verify that the group exists
      const group = await Group.findById(groupId);
      if (!group) {
        throw new Error('Group not found');
      }

      const alerts = await Alert.findByGroup(groupId)
        .populate({
          path: 'groupId',
          select: 'name accountId',
          populate: {
            path: 'accountId',
            select: 'name email'
          }
        })
        .select('-__v');

      return {
        success: true,
        data: alerts,
        message: 'Alerts retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Update alert by ID
  static async updateAlert(alertId, updateData) {
    try {
      // Remove fields that shouldn't be updated
      const { _id, createdAt, __v, ...allowedUpdates } = updateData;
      
      // If groupId is being updated, verify it exists
      if (allowedUpdates.groupId) {
        const group = await Group.findById(allowedUpdates.groupId);
        if (!group) {
          throw new Error('Group not found');
        }
      }
      
      const alert = await Alert.findByIdAndUpdate(
        alertId,
        allowedUpdates,
        { 
          new: true, 
          runValidators: true,
          select: '-__v'
        }
      ).populate({
        path: 'groupId',
        select: 'name accountId',
        populate: {
          path: 'accountId',
          select: 'name email'
        }
      });

      if (!alert) {
        throw new Error('Alert not found');
      }

      return {
        success: true,
        data: alert,
        message: 'Alert updated successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Delete alert by ID
  static async deleteAlert(alertId) {
    try {
      const alert = await Alert.findByIdAndDelete(alertId);
      
      if (!alert) {
        throw new Error('Alert not found');
      }

      return {
        success: true,
        data: null,
        message: 'Alert deleted successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Soft delete (deactivate) alert
  static async deactivateAlert(alertId) {
    try {
      const alert = await Alert.findById(alertId);
      
      if (!alert) {
        throw new Error('Alert not found');
      }

      await alert.deactivate();
      await alert.populate({
        path: 'groupId',
        select: 'name accountId',
        populate: {
          path: 'accountId',
          select: 'name email'
        }
      });

      return {
        success: true,
        data: alert,
        message: 'Alert deactivated successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get alert statistics
  static async getAlertStats() {
    try {
      const [totalAlerts, activeAlerts, inactiveAlerts] = await Promise.all([
        Alert.countDocuments(),
        Alert.countDocuments({ isActive: true }),
        Alert.countDocuments({ isActive: false })
      ]);

      return {
        success: true,
        data: {
          totalAlerts,
          activeAlerts,
          inactiveAlerts
        },
        message: 'Alert statistics retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AlertService;
