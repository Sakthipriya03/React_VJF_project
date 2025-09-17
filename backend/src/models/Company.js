const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  sector: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  type: { type: String, enum: ['Full-Time','Part-Time','Internship'], required: true },
  role: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  requirements: [{ type: String, trim: true }],
  perks: [{ type: String, trim: true }],
  tags: [{ type: String, trim: true }],
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  applicationCount: { type: Number, default: 0 },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

companySchema.virtual('timeAgo').get(function() {
  const now = new Date();
  const diff = now - this.createdAt;
  const days = Math.floor(diff / (1000*60*60*24));
  if (days <= 0) return 'Just now';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
});

companySchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Company', companySchema);

