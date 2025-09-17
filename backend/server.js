require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./src/config/database');

// Routes
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const adminRoutes = require('./src/routes/admin');
const companyRoutes = require('./src/routes/companies');
const applicationRoutes = require('./src/routes/applications');
const resourceRoutes = require('./src/routes/resources');
const contactRoutes = require('./src/routes/contact');

const app = express();
const PORT = process.env.PORT || 3005;

// Connect DB
connectDB();

// Security
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

// Body parsing
app.use(express.json({ limit: '1mb' }));

// Health
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API OK', ts: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);  // User management routes under /api/users
app.use('/api/admin', adminRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/contact', contactRoutes);

// 404
app.use('*', (req, res) => res.status(404).json({ success: false, message: 'Not found' }));

app.listen(PORT, () => {
  console.log(`API listening on ${PORT}`);
});

module.exports = app;

