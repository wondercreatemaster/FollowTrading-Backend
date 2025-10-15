const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: [true, 'Group Id is required']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for better query performance
alertSchema.index({ groupId: 1 });
alertSchema.index({ createdAt: -1 });

// Pre-save middleware
alertSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Pre-update middleware
alertSchema.pre(['updateOne', 'findOneAndUpdate'], function(next) {
  this.set({ updatedAt: new Date() });
  next();
});

// Static method to find active alerts
alertSchema.statics.findActive = function() {
  return this.find({ isActive: true });
};

// Static method to find alerts by group
alertSchema.statics.findByGroup = function(groupId) {
  return this.find({ groupId, isActive: true });
};

// Instance method to deactivate alert
alertSchema.methods.deactivate = function() {
  this.isActive = false;
  return this.save();
};

module.exports = mongoose.model('Alert', alertSchema);
