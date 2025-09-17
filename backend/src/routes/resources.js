const express = require('express');
const { auth, adminOnly } = require('../middleware/auth');
const Resource = require('../models/Resource');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Get all active resources (public access)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    
    const resources = await Resource.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, data: { resources } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch resources' });
  }
});

// Create new resource (admin only)
router.post('/', [
  auth,
  adminOnly,
  body('title').isLength({ min: 1 }).withMessage('Title is required'),
  body('description').isLength({ min: 1 }).withMessage('Description is required'),
  body('url').isURL().withMessage('Valid URL is required'),
  body('type').isLength({ min: 1 }).withMessage('Type is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { title, description, url, type } = req.body;
    
    const resource = await Resource.create({
      title,
      description,
      url,
      category: 'general', // Default category
      type,
      isFree: true, // Always set to true
      createdBy: req.user._id
    });

    await resource.populate('createdBy', 'name email');
    
    res.status(201).json({ success: true, data: { resource } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create resource' });
  }
});

// Update resource (admin only)
router.put('/:id', [
  auth,
  adminOnly,
  body('title').optional().isLength({ min: 1 }),
  body('description').optional().isLength({ min: 1 }),
  body('url').optional().isURL(),
  body('type').optional().isLength({ min: 1 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    res.json({ success: true, data: { resource } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update resource' });
  }
});

// Delete resource (admin only)
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    res.json({ success: true, message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete resource' });
  }
});

// Get all resources for admin management (admin only)
router.get('/admin/all', auth, adminOnly, async (req, res) => {
  try {
    const resources = await Resource.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, data: { resources } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch resources' });
  }
});

module.exports = router;
