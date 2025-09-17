const express = require('express');
const { auth, adminOnly } = require('../middleware/auth');
const Company = require('../models/Company');

const router = express.Router();

router.get('/', async (req, res) => {
  const { search, sector, location, type } = req.query;
  const filter = { isActive: true };
  if (sector) filter.sector = sector;
  if (location) filter.location = location;
  if (type) filter.type = type;
  if (search) filter.name = new RegExp(search, 'i');
  const companies = await Company.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: { companies } });
});

router.post('/', auth, adminOnly, async (req, res) => {
  const company = await Company.create({ ...req.body, postedBy: req.user._id });
  res.status(201).json({ success: true, data: { company } });
});

router.put('/:id', auth, adminOnly, async (req, res) => {
  const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!company) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: { company } });
});

router.delete('/:id', auth, adminOnly, async (req, res) => {
  const company = await Company.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!company) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true });
});

module.exports = router;

