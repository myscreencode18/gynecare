const Testimonial = require('../models/Testimonial.model');

exports.getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isApproved: true }).sort({ createdAt: -1 }).limit(12);
    res.json({ success: true, testimonials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.create(req.body);
    res.status(201).json({ success: true, message: 'Thank you for your review! It will be visible after approval.', testimonial });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllTestimonialsAdmin = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json({ success: true, testimonials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.approveTestimonial = async (req, res) => {
  try {
    const t = await Testimonial.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    if (!t) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, testimonial: t });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteTestimonial = async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.seedTestimonials = async (req, res) => {
  try {
    const count = await Testimonial.countDocuments();
    if (count > 0) return res.json({ success: true, message: 'Already seeded' });

    const testimonials = [
      { patientName: 'Priya Sharma', age: 28, treatment: 'Pregnancy Care', rating: 5, review: 'Dr. Neha guided me through my entire pregnancy with such care and expertise. Her calm demeanor and thorough approach made the journey beautiful. My baby and I are perfectly healthy thanks to her!', isApproved: true },
      { patientName: 'Anjali Verma', age: 32, treatment: 'PCOS Treatment', rating: 5, review: 'After years of struggling with PCOS, Dr. Neha\'s holistic treatment approach finally helped me regulate my cycles. I feel like a new person. Highly recommend her to every woman dealing with hormonal issues.', isApproved: true },
      { patientName: 'Kavita Patel', age: 35, treatment: 'Infertility Consultation', rating: 5, review: 'We had been trying to conceive for 3 years. Dr. Neha\'s compassionate approach and expert guidance helped us finally welcome our little miracle. Forever grateful!', isApproved: true },
      { patientName: 'Meena Rajput', age: 24, treatment: 'Menstrual Disorder', rating: 5, review: 'Debilitating periods have been my reality since teenage years. Dr. Neha diagnosed the root cause and provided a treatment that actually works. Life-changing!', isApproved: true },
      { patientName: 'Sunita Agarwal', age: 29, treatment: 'High-Risk Pregnancy', rating: 5, review: 'My second pregnancy was classified as high-risk due to diabetes. Dr. Neha\'s constant monitoring and reassurance made the entire experience manageable. Perfect delivery!', isApproved: true },
      { patientName: 'Pooja Mishra', age: 27, treatment: 'General Gynecology', rating: 5, review: 'Dr. Neha makes you feel completely at ease. She\'s patient, thorough, and explains everything clearly. The clinic is spotlessly clean and the staff is wonderful.', isApproved: true }
    ];

    await Testimonial.insertMany(testimonials);
    res.json({ success: true, message: `${testimonials.length} testimonials seeded` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
