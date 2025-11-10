// backend/src/routes/categories.js
const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { authenticate, isAdmin } = require('../middleware/auth');

// Get all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .populate('parent', 'name slug')
      .sort('name');

    res.json({
      success: true,
      categories
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch categories', 
      error: error.message 
    });
  }
});

// Get category by slug
router.get('/:slug', async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug })
      .populate('parent', 'name slug');

    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }

    // Get subcategories
    const subcategories = await Category.find({ parent: category._id, isActive: true });

    res.json({
      success: true,
      category,
      subcategories
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch category', 
      error: error.message 
    });
  }
});

// Create category (Admin only)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create category', 
      error: error.message 
    });
  }
});

// Update category (Admin only)
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }

    res.json({
      success: true,
      message: 'Category updated successfully',
      category
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update category', 
      error: error.message 
    });
  }
});

// Delete category (Admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }

    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete category', 
      error: error.message 
    });
  }
});

module.exports = router;