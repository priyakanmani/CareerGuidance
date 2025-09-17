const express = require('express');
const router = express.Router();
const Promotion = require('../models/Promotion');
const auth = require('../middleware/auth');
const shopAuth = require('../middleware/shopAuth');

// GET /api/promotions - Get all promotions for a shop
router.get('/', auth, shopAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const shopId = req.shop.id;
    
    // Build query object
    const query = { shop: shopId };
    
    // Add search filter if provided
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Add status filter if provided
    if (status) {
      const now = new Date();
      switch(status) {
        case 'active':
          query.isActive = true;
          query.startDate = { $lte: now };
          query.endDate = { $gte: now };
          break;
        case 'upcoming':
          query.isActive = true;
          query.startDate = { $gt: now };
          break;
        case 'expired':
          query.$or = [
            { isActive: false },
            { endDate: { $lt: now } }
          ];
          break;
      }
    }
    
    const promotions = await Promotion.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Promotion.countDocuments(query);
    
    res.json({
      promotions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching promotions:', error);
    res.status(500).json({ message: 'Server error while fetching promotions' });
  }
});

// GET /api/promotions/active - Get active promotions for a shop
router.get('/active', async (req, res) => {
  try {
    const { shop } = req.query;
    
    if (!shop) {
      return res.status(400).json({ message: 'Shop ID is required' });
    }
    
    const promotions = await Promotion.getActivePromotions(shop);
    res.json(promotions);
  } catch (error) {
    console.error('Error fetching active promotions:', error);
    res.status(500).json({ message: 'Server error while fetching active promotions' });
  }
});

// GET /api/promotions/:id - Get single promotion
router.get('/:id', auth, shopAuth, async (req, res) => {
  try {
    const promotion = await Promotion.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('applicableProducts', 'name price');
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    // Check if the promotion belongs to the user's shop
    if (promotion.shop !== req.shop.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    res.json(promotion);
  } catch (error) {
    console.error('Error fetching promotion:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    res.status(500).json({ message: 'Server error while fetching promotion' });
  }
});

// POST /api/promotions - Create new promotion
router.post('/', auth, shopAuth, async (req, res) => {
  try {
    const promotionData = {
      ...req.body,
      shop: req.shop.id,
      createdBy: req.user.id
    };
    
    const promotion = new Promotion(promotionData);
    await promotion.save();
    
    await promotion.populate('createdBy', 'name email');
    
    res.status(201).json({
      message: 'Promotion created successfully',
      promotion
    });
  } catch (error) {
    console.error('Error creating promotion:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation error',
        errors 
      });
    }
    
    res.status(500).json({ message: 'Server error while creating promotion' });
  }
});

// PUT /api/promotions/:id - Update promotion
router.put('/:id', auth, shopAuth, async (req, res) => {
  try {
    const promotion = await Promotion.findById(req.params.id);
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    // Check if the promotion belongs to the user's shop
    if (promotion.shop !== req.shop.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    // Update promotion
    Object.keys(req.body).forEach(key => {
      promotion[key] = req.body[key];
    });
    
    await promotion.save();
    await promotion.populate('createdBy', 'name email');
    
    res.json({
      message: 'Promotion updated successfully',
      promotion
    });
  } catch (error) {
    console.error('Error updating promotion:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation error',
        errors 
      });
    }
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    res.status(500).json({ message: 'Server error while updating promotion' });
  }
});

// PATCH /api/promotions/:id/status - Toggle promotion status
router.patch('/:id/status', auth, shopAuth, async (req, res) => {
  try {
    const { isActive } = req.body;
    const promotion = await Promotion.findById(req.params.id);
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    // Check if the promotion belongs to the user's shop
    if (promotion.shop !== req.shop.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    promotion.isActive = isActive;
    await promotion.save();
    
    res.json({
      message: `Promotion ${isActive ? 'activated' : 'deactivated'} successfully`,
      promotion
    });
  } catch (error) {
    console.error('Error updating promotion status:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    res.status(500).json({ message: 'Server error while updating promotion status' });
  }
});

// DELETE /api/promotions/:id - Delete promotion
router.delete('/:id', auth, shopAuth, async (req, res) => {
  try {
    const promotion = await Promotion.findById(req.params.id);
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    // Check if the promotion belongs to the user's shop
    if (promotion.shop !== req.shop.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    await Promotion.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Promotion deleted successfully' });
  } catch (error) {
    console.error('Error deleting promotion:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    res.status(500).json({ message: 'Server error while deleting promotion' });
  }
});

// POST /api/promotions/:id/apply - Apply promotion to order
router.post('/:id/apply', async (req, res) => {
  try {
    const { orderTotal, productIds } = req.body;
    const promotion = await Promotion.findById(req.params.id);
    
    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    // Check if promotion is valid
    if (!promotion.isValid()) {
      return res.status(400).json({ message: 'Promotion is not valid or has expired' });
    }
    
    // Check minimum purchase requirement
    if (orderTotal < promotion.minimumPurchase) {
      return res.status(400).json({ 
        message: `Order total must be at least ₹${promotion.minimumPurchase} to use this promotion` 
      });
    }
    
    // Check if promotion applies to specific products
    if (promotion.applicableProducts && promotion.applicableProducts.length > 0) {
      if (!productIds || !productIds.some(id => promotion.applicableProducts.includes(id))) {
        return res.status(400).json({ 
          message: 'This promotion does not apply to any products in your order' 
        });
      }
    }
    
    // Calculate discount
    let discountAmount = 0;
    if (promotion.discountType === 'percentage') {
      discountAmount = orderTotal * (promotion.discountValue / 100);
    } else {
      discountAmount = Math.min(orderTotal, promotion.discountValue);
    }
    
    // Update usage count
    if (promotion.usageLimit) {
      promotion.timesUsed += 1;
      await promotion.save();
    }
    
    res.json({
      success: true,
      discountAmount,
      finalAmount: orderTotal - discountAmount,
      promotion: {
        name: promotion.name,
        discountType: promotion.discountType,
        discountValue: promotion.discountValue
      }
    });
  } catch (error) {
    console.error('Error applying promotion:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    res.status(500).json({ message: 'Server error while applying promotion' });
  }
});

module.exports = router;