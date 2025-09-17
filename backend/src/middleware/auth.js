const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to authenticate user using JWT token
const auth = async (req, res, next) => {
  try {
    const header = req.header('Authorization') || '';
    const token = header.replace('Bearer ', '');
    // If no token is provided, return 401 Unauthorized
    if (!token) return res.status(401).json({ success: false, message: 'No token' });
    const decoded = jwt.verify(token, process.env.JWT_SECRET); //verify token validity
    const user = await User.findById(decoded.userId);
    // If user does not exist or is not active, return 401 Unauthorized
    if (!user || !user.isActive) return res.status(401).json({ success: false, message: 'Invalid user' });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
};

// Middleware to allow only admin users to access certain routes
const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'Admin') return res.status(403).json({ success: false, message: 'Forbidden' });
  next();
};

module.exports = { auth, adminOnly };

