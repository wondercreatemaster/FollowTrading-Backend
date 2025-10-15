const Group = require('../models/group.model');
const Account = require('../models/account.model');

class GroupService {
  // Create a new group
  static async createGroup(groupData) {
    try {
      // Verify that the account exists
      const account = await Account.findById(groupData.accountId);
      if (!account) {
        throw new Error('Account not found');
      }

      const group = new Group(groupData);
      const savedGroup = await group.save();
      
      // Populate the account reference
      await savedGroup.populate('accountId', 'name email');
      
      return {
        success: true,
        data: savedGroup,
        message: 'Group created successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get all groups with optional filtering and pagination
  static async getAllGroups(options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'desc',
        isActive = null,
        accountId = null,
        search = null
      } = options;

      // Build query
      let query = {};
      
      if (isActive !== null) {
        query.isActive = isActive;
      }

      if (accountId) {
        query.accountId = accountId;
      }

      if (search) {
        query.name = { $regex: search, $options: 'i' };
      }

      // Calculate pagination
      const skip = (page - 1) * limit;
      const sortOptions = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

      // Execute query with population
      const [groups, total] = await Promise.all([
        Group.find(query)
          .populate('accountId', 'name email')
          .sort(sortOptions)
          .skip(skip)
          .limit(parseInt(limit))
          .select('-__v'),
        Group.countDocuments(query)
      ]);

      const totalPages = Math.ceil(total / limit);

      return {
        success: true,
        data: {
          groups,
          pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalGroups: total,
            hasNext: page < totalPages,
            hasPrev: page > 1
          }
        },
        message: 'Groups retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get group by ID
  static async getGroupById(groupId) {
    try {
      const group = await Group.findById(groupId)
        .populate('accountId', 'name email')
        .select('-__v');
      
      if (!group) {
        throw new Error('Group not found');
      }

      return {
        success: true,
        data: group,
        message: 'Group retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get groups by account ID
  static async getGroupsByAccount(accountId) {
    try {
      // Verify that the account exists
      const account = await Account.findById(accountId);
      if (!account) {
        throw new Error('Account not found');
      }

      const groups = await Group.findByAccount(accountId)
        .populate('accountId', 'name email')
        .select('-__v');

      return {
        success: true,
        data: groups,
        message: 'Groups retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Update group by ID
  static async updateGroup(groupId, updateData) {
    try {
      // Remove fields that shouldn't be updated
      const { _id, createdAt, __v, ...allowedUpdates } = updateData;
      
      // If accountId is being updated, verify it exists
      if (allowedUpdates.accountId) {
        const account = await Account.findById(allowedUpdates.accountId);
        if (!account) {
          throw new Error('Account not found');
        }
      }
      
      const group = await Group.findByIdAndUpdate(
        groupId,
        allowedUpdates,
        { 
          new: true, 
          runValidators: true,
          select: '-__v'
        }
      ).populate('accountId', 'name email');

      if (!group) {
        throw new Error('Group not found');
      }

      return {
        success: true,
        data: group,
        message: 'Group updated successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Delete group by ID
  static async deleteGroup(groupId) {
    try {
      const group = await Group.findByIdAndDelete(groupId);
      
      if (!group) {
        throw new Error('Group not found');
      }

      return {
        success: true,
        data: null,
        message: 'Group deleted successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Soft delete (deactivate) group
  static async deactivateGroup(groupId) {
    try {
      const group = await Group.findById(groupId);
      
      if (!group) {
        throw new Error('Group not found');
      }

      await group.deactivate();
      await group.populate('accountId', 'name email');

      return {
        success: true,
        data: group,
        message: 'Group deactivated successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get group statistics
  static async getGroupStats() {
    try {
      const [totalGroups, activeGroups, inactiveGroups] = await Promise.all([
        Group.countDocuments(),
        Group.countDocuments({ isActive: true }),
        Group.countDocuments({ isActive: false })
      ]);

      return {
        success: true,
        data: {
          totalGroups,
          activeGroups,
          inactiveGroups
        },
        message: 'Group statistics retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = GroupService;
