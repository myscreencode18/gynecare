// auth.routes.js
const express = require('express');
const router = express.Router();
const { register, login, getMe, seedAdmin } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/seed-admin', seedAdmin);

module.exports = router;
