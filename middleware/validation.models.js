// Validation middleware for account, group, and alert models

// Account validation
const validateAccount = (req, res, next) => {
  const { name, email } = req.body;
  const errors = [];

  // Validate name
  if (!name || typeof name !== 'string') {
    errors.push('Name is required and must be a string');
  } else if (name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  } else if (name.trim().length > 50) {
    errors.push('Name cannot exceed 50 characters');
  }

  // Validate email
  if (!email || typeof email !== 'string') {
    errors.push('Email is required and must be a string');
  } else {
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email.trim())) {
      errors.push('Please provide a valid email address');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Sanitize data
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();

  next();
};

const validateAccountUpdate = (req, res, next) => {
  const { name, email } = req.body;
  const errors = [];

  // Validate name if provided
  if (name !== undefined) {
    if (typeof name !== 'string') {
      errors.push('Name must be a string');
    } else if (name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    } else if (name.trim().length > 50) {
      errors.push('Name cannot exceed 50 characters');
    }
  }

  // Validate email if provided
  if (email !== undefined) {
    if (typeof email !== 'string') {
      errors.push('Email must be a string');
    } else {
      const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(email.trim())) {
        errors.push('Please provide a valid email address');
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Sanitize data
  if (name !== undefined) {
    req.body.name = name.trim();
  }
  if (email !== undefined) {
    req.body.email = email.trim().toLowerCase();
  }

  next();
};

// Group validation
const validateGroup = (req, res, next) => {
  const { name, accountId } = req.body;
  const errors = [];

  // Validate name
  if (!name || typeof name !== 'string') {
    errors.push('Name is required and must be a string');
  } else if (name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  } else if (name.trim().length > 100) {
    errors.push('Name cannot exceed 100 characters');
  }

  // Validate accountId
  if (!accountId || typeof accountId !== 'string') {
    errors.push('Account ID is required and must be a string');
  } else if (!accountId.match(/^[0-9a-fA-F]{24}$/)) {
    errors.push('Account ID must be a valid MongoDB ObjectId');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Sanitize data
  req.body.name = name.trim();

  next();
};

const validateGroupUpdate = (req, res, next) => {
  const { name, accountId } = req.body;
  const errors = [];

  // Validate name if provided
  if (name !== undefined) {
    if (typeof name !== 'string') {
      errors.push('Name must be a string');
    } else if (name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    } else if (name.trim().length > 100) {
      errors.push('Name cannot exceed 100 characters');
    }
  }

  // Validate accountId if provided
  if (accountId !== undefined) {
    if (typeof accountId !== 'string') {
      errors.push('Account ID must be a string');
    } else if (!accountId.match(/^[0-9a-fA-F]{24}$/)) {
      errors.push('Account ID must be a valid MongoDB ObjectId');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Sanitize data
  if (name !== undefined) {
    req.body.name = name.trim();
  }

  next();
};

// Alert validation
const validateAlert = (req, res, next) => {
  const { name, groupId } = req.body;
  const errors = [];

  // Validate name
  if (!name || typeof name !== 'string') {
    errors.push('Name is required and must be a string');
  } else if (name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  } else if (name.trim().length > 100) {
    errors.push('Name cannot exceed 100 characters');
  }

  // Validate groupId
  if (!groupId || typeof groupId !== 'string') {
    errors.push('Group ID is required and must be a string');
  } else if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
    errors.push('Group ID must be a valid MongoDB ObjectId');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Sanitize data
  req.body.name = name.trim();

  next();
};

const validateAlertUpdate = (req, res, next) => {
  const { name, groupId } = req.body;
  const errors = [];

  // Validate name if provided
  if (name !== undefined) {
    if (typeof name !== 'string') {
      errors.push('Name must be a string');
    } else if (name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    } else if (name.trim().length > 100) {
      errors.push('Name cannot exceed 100 characters');
    }
  }

  // Validate groupId if provided
  if (groupId !== undefined) {
    if (typeof groupId !== 'string') {
      errors.push('Group ID must be a string');
    } else if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
      errors.push('Group ID must be a valid MongoDB ObjectId');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Sanitize data
  if (name !== undefined) {
    req.body.name = name.trim();
  }

  next();
};

// MongoDB ObjectId validation middleware
const validateObjectId = (paramName) => {
  return (req, res, next) => {
    const id = req.params[paramName];
    
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: `${paramName} must be a valid MongoDB ObjectId`
      });
    }
    
    next();
  };
};

module.exports = {
  validateAccount,
  validateAccountUpdate,
  validateGroup,
  validateGroupUpdate,
  validateAlert,
  validateAlertUpdate,
  validateObjectId
};
