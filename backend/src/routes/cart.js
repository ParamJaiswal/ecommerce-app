// backend/src/routes/cart.js
const express = require('express');
const router = express.Router();
const Cart = require('backend/src/models/Cart.js');
const Product = require('../models/Product');
const { authenticate } = require('../middleware/auth');

// Get user's cart
router.get('/', authenticate, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name price discountPrice images stock');

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
      await cart.save();
    }

    res.json({
      success: true,
      cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch cart', 
      error: error.message 
    });
  }
});

// Add item to cart
router.post('/add', authenticate, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: 'Insufficient stock' 
      });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    const price = product.discountPrice || product.price;

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
      cart.items[existingItemIndex].price = price;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price
      });
    }

    await cart.save();
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.json({
      success: true,
      message: 'Item added to cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to add item to cart', 
      error: error.message 
    });
  }
});

// Update cart item quantity
router.put('/update/:itemId', authenticate, async (req, res) => {
  try {
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart not found' 
      });
    }

    const item = cart.items.id(req.params.itemId);

    if (!item) {
      return res.status(404).json({ 
        success: false, 
        message: 'Item not found in cart' 
      });
    }

    const product = await Product.findById(item.product);

    if (product.stock < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: 'Insufficient stock' 
      });
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.json({
      success: true,
      message: 'Cart updated',
      cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update cart', 
      error: error.message 
    });
  }
});

// Remove item from cart
router.delete('/remove/:itemId', authenticate, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart not found' 
      });
    }

    cart.items = cart.items.filter(
      item => item._id.toString() !== req.params.itemId
    );

    await cart.save();
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.json({
      success: true,
      message: 'Item removed from cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to remove item', 
      error: error.message 
    });
  }
});

// Clear cart
router.delete('/clear', authenticate, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart not found' 
      });
    }

    cart.items = [];
    cart.promoCode = undefined;
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared',
      cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to clear cart', 
      error: error.message 
    });
  }
});

// Apply promo code
router.post('/promo', authenticate, async (req, res) => {
  try {
    const { code } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart not found' 
      });
    }

    // Mock promo codes (in real app, fetch from database)
    const promoCodes = {
      'SAVE10': 10,
      'SAVE20': 20,
      'WELCOME': 15
    };

    const discount = promoCodes[code.toUpperCase()];

    if (!discount) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid promo code' 
      });
    }

    cart.promoCode = { code: code.toUpperCase(), discount };
    await cart.save();
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.json({
      success: true,
      message: 'Promo code applied',
      cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to apply promo code', 
      error: error.message 
    });
  }
});

module.exports = router;