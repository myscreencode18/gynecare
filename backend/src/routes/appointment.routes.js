const express = require('express');
const router = express.Router();
const { getAvailableSlots, createAppointment, getAllAppointments, updateAppointmentStatus, getDashboardStats } = require('../controllers/appointment.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get('/slots', getAvailableSlots);
router.post('/', createAppointment);
router.get('/', protect, adminOnly, getAllAppointments);
router.put('/:id/status', protect, adminOnly, updateAppointmentStatus);
router.get('/stats', protect, adminOnly, getDashboardStats);

module.exports = router;
