const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  age: { type: Number },
  treatment: { type: String },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  review: { type: String, required: true },
  isApproved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
