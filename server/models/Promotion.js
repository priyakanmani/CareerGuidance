const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Promotion name is required'],
    trim: true,
    maxlength: [100, 'Promotion name cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  discountType: {
    type: String,
    enum: ['percentage', 'fixed'],
    default: 'percentage',
    required: true
  },
  discountValue: {
    type: Number,
    required: [true, 'Discount value is required'],
    min: [0, 'Discount value cannot be negative']
  },
  minimumPurchase: {
    type: Number,
    default: 0,
    min: [0, 'Minimum purchase cannot be negative']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required'],
    validate: {
      validator: function(value) {
        return value > this.startDate;
      },
      message: 'End date must be after start date'
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  shop: {
    type: String,
    required: [true, 'Shop ID is required'],
    ref: 'Shop'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  applicableProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  usageLimit: {
    type: Number,
    min: [0, 'Usage limit cannot be negative']
  },
  timesUsed: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for better query performance
promotionSchema.index({ shop: 1, isActive: 1 });
promotionSchema.index({ startDate: 1, endDate: 1 });
promotionSchema.index({ shop: 1, createdAt: -1 });

// Static method to check if promotion is currently active
promotionSchema.statics.getActivePromotions = function(shopId) {
  const now = new Date();
  return this.find({
    shop: shopId,
    isActive: true,
    startDate: { $lte: now },
    endDate: { $gte: now }
  });
};

// Instance method to check if promotion is valid
promotionSchema.methods.isValid = function() {
  const now = new Date();
  return this.isActive && 
         this.startDate <= now && 
         this.endDate >= now &&
         (!this.usageLimit || this.timesUsed < this.usageLimit);
};

// Middleware to validate dates before saving
promotionSchema.pre('save', function(next) {
  if (this.endDate <= this.startDate) {
    next(new Error('End date must be after start date'));
  } else {
    next();
  }
});

module.exports = mongoose.model('Promotion', promotionSchema);