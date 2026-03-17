exports.sendContactMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email and message are required' });
    }
    // In production, integrate nodemailer here
    console.log('Contact message received:', { name, email, phone, subject, message });
    res.json({ success: true, message: 'Your message has been received. We will get back to you within 24 hours.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
