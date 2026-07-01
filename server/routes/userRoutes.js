const express = require('express');
const r = express.Router();
const { getProfile, updateProfile, changePassword, getAllUsers, toggleUserStatus } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

r.get('/profile',           protect, getProfile);
r.put('/profile',           protect, updateProfile);
r.put('/change-password',   protect, changePassword);
r.get('/',                  protect, adminOnly, getAllUsers);
r.put('/:id/toggle-status', protect, adminOnly, toggleUserStatus);

module.exports = r;