const express = require('express');
const r = express.Router();
const { getNotifications, markAsRead, markAllAsRead } = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

r.get('/',           protect, getNotifications);
r.put('/read-all',   protect, markAllAsRead);
r.put('/:id/read',   protect, markAsRead);

module.exports = r;