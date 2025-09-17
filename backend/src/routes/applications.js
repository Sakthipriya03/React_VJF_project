const express = require('express');
const { auth } = require('../middleware/auth');
const User = require('../models/User');
const Company = require('../models/Company');
const Application = require('../models/Applications');
const multer = require('multer');

const router = express.Router();
const upload = multer();

// User applies with resume upload
router.post('/apply/:companyId', auth, upload.single('resume'), async (req, res) => {
  try {
    if (req.user.role !== 'User') return res.status(403).json({ success: false, message: 'Forbidden' });
    const company = await Company.findById(req.params.companyId);
    if (!company || !company.isActive) return res.status(404).json({ success: false, message: 'Not found' });

    // If file provided, store in DB as buffer
    const file = req.file;
    const application = new Application({
      user: req.user._id,
      company: company._id,
      filename: file ? file.originalname : undefined,
      contentType: file ? file.mimetype : undefined,
      data: file ? file.buffer : undefined
    });
    await application.save();
    await Company.findByIdAndUpdate(company._id, { $inc: { applicationCount: 1 } });
    res.json({ success: true, data: application });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get current user's applications
router.get('/user', auth, async (req, res) => {
  try {
    const apps = await Application.find({ user: req.user._id }).populate('company', 'name role');
    res.json({ success: true, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Admin: list all applications (with user and company)
router.get('/admin', auth, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') return res.status(403).json({ success: false, message: 'Forbidden' });
    const apps = await Application.find().populate('user', 'name email contactNumber').populate('company', 'name role');
    res.json({ success: true, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Admin: get resume file
router.get('/admin/:id/resume', auth, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') return res.status(403).json({ success: false, message: 'Forbidden' });
    const app = await Application.findById(req.params.id);
    if (!app || !app.data) return res.status(404).json({ success: false, message: 'Resume not found' });
    res.set('Content-Type', app.contentType || 'application/octet-stream');
    res.set('Content-Disposition', `attachment; filename="${app.filename || 'resume'}"`);
    res.send(app.data);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Admin: update status (shortlist or reject)
router.put('/admin/:id/status', auth, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    const { status } = req.body;
    if (!['Shortlisted','Rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const app = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!app) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    res.json({ success: true, data: app });
  } catch (err) {
    console.error('Error updating application status:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;


