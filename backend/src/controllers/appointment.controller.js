const Appointment = require('../models/Appointment.model');

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM'
];

exports.getAvailableSlots = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ success: false, message: 'Date required' });

    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const booked = await Appointment.find({
      date: { $gte: start, $lte: end },
      status: { $ne: 'cancelled' }
    }).select('timeSlot');

    const bookedSlots = booked.map(a => a.timeSlot);
    const available = TIME_SLOTS.filter(slot => !bookedSlots.includes(slot));

    res.json({ success: true, slots: available, booked: bookedSlots });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createAppointment = async (req, res) => {
  try {
    const { patientName, email, phone, age, service, date, timeSlot, message, isFirstVisit } = req.body;

    // Check slot availability
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const conflict = await Appointment.findOne({
      date: { $gte: start, $lte: end },
      timeSlot,
      status: { $ne: 'cancelled' }
    });
    if (conflict) return res.status(409).json({ success: false, message: 'This slot is already booked. Please choose another.' });

    const appointment = await Appointment.create({
      patientName, email, phone, age, service, date, timeSlot, message, isFirstVisit
    });

    res.status(201).json({ success: true, message: 'Appointment booked successfully!', appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllAppointments = async (req, res) => {
  try {
    const { status, date, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (date) {
      const start = new Date(date); start.setHours(0, 0, 0, 0);
      const end = new Date(date); end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }

    const total = await Appointment.countDocuments(query);
    const appointments = await Appointment.find(query)
      .sort({ date: 1, timeSlot: 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, page: Number(page), appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);

    const [total, todayCount, pending, confirmed] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ date: { $gte: today, $lt: tomorrow } }),
      Appointment.countDocuments({ status: 'pending' }),
      Appointment.countDocuments({ status: 'confirmed' })
    ]);

    res.json({ success: true, stats: { total, today: todayCount, pending, confirmed } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
