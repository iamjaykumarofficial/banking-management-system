const express = require('express');
const r = express.Router();
const { deposit, withdraw, transfer, getTransactionHistory, getAllTransactions, getMyTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

r.post('/deposit',   protect, deposit);
r.post('/withdraw',  protect, withdraw);
r.post('/transfer',  protect, transfer);
r.get('/',           protect, getMyTransactions);
r.get('/history',    protect, getTransactionHistory);
r.get('/all',        protect, adminOnly, getAllTransactions);

module.exports = r;