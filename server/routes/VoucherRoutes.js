const express = require('express');
const r = express.Router();
const { generateVoucher, redeemVoucher, getMyVouchers } = require('../controllers/voucherController');
const { protect } = require('../middleware/authMiddleware');

r.post('/generate', protect, generateVoucher);
r.post('/redeem',   protect, redeemVoucher);
r.get('/my',        protect, getMyVouchers);

module.exports = r;