// authRoutes.js
const express = require('express');
const r = express.Router();
const { register, login, logout, getMe, forgotPassword, resetPassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
r.post('/register', register);
r.post('/login', login);
r.post('/logout', logout);
r.get('/me', protect, getMe);
r.post('/forgot-password', forgotPassword);
r.put('/reset-password/:token', resetPassword);
module.exports = r;