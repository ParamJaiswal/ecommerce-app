// backend/src/routes/wishlist.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');

// Get user's wishlist
router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('wishlist', 'name price discountPrice images stock ratings');

    res.json({
      success: true,
      wishlist: user.wishlist
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch wishlist', 
      error: error.message 
    });
  }
});

// Add product to wishlist
router.post('/add/:productId', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user.wishlist.includes(req.params.productId)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Product already in wishlist' 
      });
    }

    user.wishlist.push(req.params.productId);
    await user.save();

    await user.populate('wishlist', 'name price discountPrice images stock ratings');

    res.json({
      success: true,
      message: 'Added to wishlist',
      wishlist: user.wishlist
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to add to wishlist', 
      error: error.message 
    });
  }
});

// Remove product from wishlist
router.delete('/remove/:productId', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.wishlist = user.wishlist.filter(
      id => id.toString() !== req.params.productId
    );

    await user.save();
    await user.populate('wishlist', 'name price discountPrice images stock ratings');

    res.json({
      success: true,
      message: 'Removed from wishlist',
      wishlist: user.wishlist
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to remove from wishlist', 
      error: error.message 
    });
  }
});

// Clear wishlist
router.delete('/clear', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.wishlist = [];
    await user.save();

    res.json({
      success: true,
      message: 'Wishlist cleared',
      wishlist: []
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to clear wishlist', 
      error: error.message 
    });
  }
});

module.exports = router;