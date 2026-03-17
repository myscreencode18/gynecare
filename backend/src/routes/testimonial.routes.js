const express = require('express');
const router = express.Router();
const { getTestimonials, createTestimonial, getAllTestimonialsAdmin, approveTestimonial, deleteTestimonial, seedTestimonials } = require('../controllers/testimonial.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get('/', getTestimonials);
router.post('/', createTestimonial);
router.get('/admin/all', protect, adminOnly, getAllTestimonialsAdmin);
router.put('/:id/approve', protect, adminOnly, approveTestimonial);
router.delete('/:id', protect, adminOnly, deleteTestimonial);
router.post('/seed', seedTestimonials);

module.exports = router;
