const express = require('express');
const r = express.Router();
const { applyLoan, getMyLoans, getAllLoans, approveLoan, rejectLoan } = require('../controllers/loanController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

r.post('/apply',      protect, applyLoan);
r.get('/',            protect, getMyLoans);
r.get('/my',          protect, getMyLoans);
r.get('/all',         protect, adminOnly, getAllLoans);
r.put('/:id/approve', protect, adminOnly, approveLoan);
r.put('/:id/reject',  protect, adminOnly, rejectLoan);

module.exports = r;