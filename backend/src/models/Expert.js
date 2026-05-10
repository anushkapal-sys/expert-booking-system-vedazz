const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  date: { type: String, required: true },          // 'YYYY-MM-DD'
  time: { type: String, required: true },          // 'HH:MM'
  isBooked: { type: Boolean, default: false },
}, { _id: false });

const expertSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Expert name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Data Science', 'Web Development', 'Product Management', 'UI/UX Design', 'Career Coaching'],
  },
  experience: {
    type: Number,
    required: [true, 'Experience is required'],
    min: [0, 'Experience cannot be negative'],
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 1,
    max: 5,
  },
  reviewCount: { type: Number, default: 0 },
  bio: { type: String, trim: true },
  expertise: [{ type: String, trim: true }],
  hourlyRate: { type: Number, required: true, min: 0 },
  initials: { type: String },
  color: { type: String, default: '#0f0d0a' },
  slots: [slotSchema],
}, { timestamps: true });

// Text index for search
expertSchema.index({ name: 'text', category: 'text' });
expertSchema.index({ category: 1 });

module.exports = mongoose.model('Expert', expertSchema);
