// Validation middleware for user data

const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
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

  // Validate age (optional)
  if (age !== undefined) {
    if (typeof age !== 'number' || age < 0 || age > 120) {
      errors.push('Age must be a number between 0 and 120');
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
  if (age !== undefined) {
    req.body.age = Math.round(age);
  }

  next();
};

const validateUserUpdate = (req, res, next) => {
  const { name, email, age, isActive } = req.body;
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

  // Validate age if provided
  if (age !== undefined) {
    if (typeof age !== 'number' || age < 0 || age > 120) {
      errors.push('Age must be a number between 0 and 120');
    }
  }

  // Validate isActive if provided
  if (isActive !== undefined && typeof isActive !== 'boolean') {
    errors.push('isActive must be a boolean value');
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
  if (age !== undefined) {
    req.body.age = Math.round(age);
  }

  next();
};

module.exports = {
  validateUser,
  validateUserUpdate
};

