const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  filename: { type: String },
  contentType: { type: String },
  data: { type: Buffer },
  status: { type: String, enum: ['Applied','Shortlisted','Rejected'], default: 'Applied' }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
