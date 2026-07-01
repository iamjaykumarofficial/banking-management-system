const express = require('express');
const r = express.Router();
const { getDashboardStats } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');
const { User, Account, Transaction, Loan } = require('../models');

// GET /api/admin/dashboard
r.get('/dashboard', protect, adminOnly, getDashboardStats);

// GET /api/admin/loans
r.get('/loans', protect, adminOnly, async (req, res) => {
  try {
    const loans = await Loan.findAll({
      include: [
        { model: User,    as: 'user',    attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Account, as: 'account', attributes: ['id', 'accountNumber', 'accountType'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, loans });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/users
r.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password', 'resetPasswordToken', 'resetPasswordExpire'] },
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/accounts
r.get('/accounts', protect, adminOnly, async (req, res) => {
  try {
    const accounts = await Account.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, accounts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/transactions
r.get('/transactions', protect, adminOnly, async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      include: [
        { model: Account, as: 'fromAccount', attributes: ['id', 'accountNumber'] },
        { model: Account, as: 'toAccount',   attributes: ['id', 'accountNumber'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: 200,
    });
    res.json({ success: true, transactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/admin/loans/:id/approve
r.put('/loans/:id/approve', protect, adminOnly, async (req, res) => {
  try {
    const loan = await Loan.findByPk(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: 'Loan not found' });
    if (loan.status !== 'pending') return res.status(400).json({ success: false, message: 'Loan already processed' });

    const account = await Account.findByPk(loan.accountId);
    account.balance = parseFloat(account.balance) + parseFloat(loan.amount);
    await account.save();

    await Transaction.create({
      toAccountId: loan.accountId,
      type: 'loan_disbursement',
      amount: parseFloat(loan.amount),
      description: `${loan.loanType} loan disbursement`,
      balanceAfter: account.balance,
      status: 'completed',
    });

    loan.status      = 'active';
    loan.approvedAt  = new Date();
    loan.disbursedAt = new Date();
    await loan.save();

    res.json({ success: true, message: 'Loan approved & disbursed', loan });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/admin/loans/:id/reject
r.put('/loans/:id/reject', protect, adminOnly, async (req, res) => {
  try {
    const loan = await Loan.findByPk(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: 'Loan not found' });
    if (loan.status !== 'pending') return res.status(400).json({ success: false, message: 'Loan already processed' });
    loan.status = 'rejected';
    await loan.save();
    res.json({ success: true, message: 'Loan rejected', loan });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/admin/users/:id/toggle
r.put('/users/:id/toggle', protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = r;