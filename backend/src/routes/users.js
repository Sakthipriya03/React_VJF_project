const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Get user statistics (Admin only)
router.get('/stats', auth, adminOnly, async (req, res) => {
  try {
    const userCount = await User.countDocuments({ role: 'User' });
    const adminCount = await User.countDocuments({ role: 'Admin' });
    const totalUsers = await User.countDocuments();
    
    res.json({ 
      success: true, 
      data: { 
        userCount, 
        adminCount, 
        totalUsers 
      } 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch user statistics' });
  }
});

// Get all users with pagination and search (Admin only)
router.get('/', auth, adminOnly, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const filter = { role: 'User' }; // Only show regular users, exclude admins
    
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }
    
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await User.countDocuments(filter);
    
    res.json({
      success: true,
      data: {
        users,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        total
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
});

// Get single user by ID (Admin only)
router.get('/:id', auth, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, data: { user } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch user' });
  }
});

// Update user (Admin only)
router.put('/:id', [
  auth,
  adminOnly,
  body('name').optional().isLength({ min: 2 }),
  body('email').optional().isEmail(),
  body('contactNumber').optional().isLength({ min: 10, max: 10 }),
  body('isActive').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    // First check if the user exists and is a regular user (not admin)
    const existingUser = await User.findById(req.params.id);
    if (!existingUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    if (existingUser.role === 'Admin') {
      return res.status(403).json({ success: false, message: 'Cannot modify admin accounts' });
    }

    const { name, email, contactNumber, isActive } = req.body;
    const updateData = {};
    
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (contactNumber) updateData.contactNumber = contactNumber;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    
    // Keep role as 'User' - don't allow role changes
    updateData.role = 'User';

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, data: { user } });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }
    res.status(500).json({ success: false, message: 'Failed to update user' });
  }
});

// Delete user (Admin only)
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    // First check if the user exists and is a regular user (not admin)
    const existingUser = await User.findById(req.params.id);
    if (!existingUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    if (existingUser.role === 'Admin') {
      return res.status(403).json({ success: false, message: 'Cannot delete admin accounts' });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete user' });
  }
});

module.exports = router;
