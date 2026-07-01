const { Account, User } = require('../models');
const generateAccountNumber = require('../utils/accountNumberGenerator');

// POST /api/accounts
const createAccount = async (req, res) => {
  try {
    const { accountType } = req.body;
    const accountNumber = await generateAccountNumber();
    const account = await Account.create({
      userId: req.user.id,
      accountNumber,
      accountType: accountType || 'savings',
    });
    res.status(201).json({ success: true, message: 'Account created successfully', account });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/accounts  (my accounts)
const getMyAccounts = async (req, res) => {
  try {
    const accounts = await Account.findAll({ where: { userId: req.user.id, isActive: true } });
    res.json({ success: true, accounts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/accounts/:id
const getAccount = async (req, res) => {
  try {
    const account = await Account.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!account) return res.status(404).json({ success: false, message: 'Account not found' });
    res.json({ success: true, account });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/accounts/all  (admin)
const getAllAccounts = async (req, res) => {
  try {
    const accounts = await Account.findAll({
      include: [{ model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email', 'phone'] }],
    });
    res.json({ success: true, count: accounts.length, accounts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/accounts/:id/toggle (admin)
const toggleAccount = async (req, res) => {
  try {
    const account = await Account.findByPk(req.params.id);
    if (!account) return res.status(404).json({ success: false, message: 'Account not found' });
    account.isActive = !account.isActive;
    await account.save();
    res.json({ success: true, message: `Account ${account.isActive ? 'activated' : 'deactivated'}`, account });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/accounts/:id  (self-service close, by the account owner)
const closeAccount = async (req, res) => {
  try {
    const account = await Account.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!account) return res.status(404).json({ success: false, message: 'Account not found' });

    if (parseFloat(account.balance) > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot close account with remaining balance of ₹${account.balance}. Please withdraw or transfer your funds first.`,
      });
    }

    const remainingActive = await Account.count({ where: { userId: req.user.id, isActive: true } });
    if (remainingActive <= 1) {
      return res.status(400).json({
        success: false,
        message: 'You must have at least one active account. Open another account before closing this one.',
      });
    }

    account.isActive = false;
    await account.save();
    res.json({ success: true, message: 'Account closed successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createAccount, getMyAccounts, getAccount, getAllAccounts, toggleAccount, closeAccount };