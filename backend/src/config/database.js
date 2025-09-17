const mongoose = require('mongoose');
const User = require('../models/User');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb+srv://jobfair:Varad2004@job-fair-portal.zlddphh.mongodb.net/job-fair-portal?retryWrites=true&w=majority&appName=job-fair-portal';
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Atlas connected successfully');
    console.log(` Database: ${mongoose.connection.name}`);
    console.log(`Host: ${mongoose.connection.host}`);
    
    // Create admin user if it doesn't exist
    await createAdminUser();
  } catch (err) {
    console.error('MongoDB Atlas connection error:', err.message);
    process.exit(1);
  }
};

const createAdminUser = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME;
    const adminContact = process.env.ADMIN_CONTACT;

    if (!adminEmail || !adminPassword || !adminName || !adminContact) {
      console.warn(' Admin environment variables not set. Skipping admin user creation.');
      return;
    }

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: adminEmail, role: 'Admin' });
    
    if (existingAdmin) {
      console.log(' Admin user already exists');
      return;
    }

    // Create admin user
    const adminUser = await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      contactNumber: adminContact,
      role: 'Admin'
    });

    console.log('Admin user created successfully');
    console.log(`Admin Email: ${adminEmail}`);
  } catch (error) {
    console.error('Error creating admin user:', error.message);
  }
};

module.exports = connectDB;

