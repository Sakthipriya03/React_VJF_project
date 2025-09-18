const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

const router = express.Router();
//token generation function
const genToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

// User Registration
router.post('/register', [
  body('name').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)'),
  body('contactNumber').isLength({ min: 10, max: 10 }).withMessage('Contact number must be exactly 10 digits'),
  body('role').isIn(['User','Admin']).withMessage('Invalid role')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  
  const { name, email, password, contactNumber, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ success: false, message: 'Email already registered' });
  
  const user = await User.create({ name, email, password, contactNumber, role });
  const token = genToken(user._id);
  
  return res.status(201).json({ 
    success: true, 
    data: { 
      user: { id: user._id, name, email, contactNumber, role }, 
      token 
    } 
  });
});

// User Login
router.post('/login', [
  body('email').isEmail(),
  body('password').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  
  const { email, password, role = 'User' } = req.body;
  
  // Find user by email
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    console.log(`Login attempt failed: User not found for email ${email}`);
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  
  // Check password
  const ok = await user.comparePassword(password);
  if (!ok) {
    console.log(`Login attempt failed: Invalid password for email ${email}`);
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  
  // Generate token
  const token = genToken(user._id);
  return res.json({ 
    success: true, 
    data: { 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        contactNumber: user.contactNumber, 
        role: user.role 
      }, 
      token 
    } 
  });
});

module.exports = router;