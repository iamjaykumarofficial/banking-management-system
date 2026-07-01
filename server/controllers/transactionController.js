const { sequelize } = require('../config/db');
const { Account, Transaction } = require('../models');
const { Op } = require('sequelize');

// POST /api/transactions/deposit
const deposit = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { accountId, amount, description } = req.body;
    if (!amount || amount <= 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }

    const account = await Account.findOne({ where: { id: accountId, userId: req.user.id }, transaction: t });
    if (!account) { await t.rollback(); return res.status(404).json({ success: false, message: 'Account not found' }); }
    if (!account.isActive) { await t.rollback(); return res.status(400).json({ success: false, message: 'Account is inactive' }); }

    account.balance = parseFloat(account.balance) + parseFloat(amount);
    await account.save({ transaction: t });

    const txn = await Transaction.create({
      toAccountId: accountId,
      type: 'deposit',
      amount: parseFloat(amount),
      description: description || 'Cash Deposit',
      balanceAfter: account.balance,
      status: 'completed',
    }, { transaction: t });

    await t.commit();
    res.json({ success: true, message: `₹${amount} deposited successfully`, transaction: txn, balance: account.balance });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/transactions/withdraw
const withdraw = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { accountId, amount, description } = req.body;
    if (!amount || amount <= 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }

    const account = await Account.findOne({ where: { id: accountId, userId: req.user.id }, transaction: t });
    if (!account) { await t.rollback(); return res.status(404).json({ success: false, message: 'Account not found' }); }
    if (parseFloat(account.balance) < parseFloat(amount)) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Insufficient balance' });
    }
    const afterBalance = parseFloat(account.balance) - parseFloat(amount);
    if (afterBalance < parseFloat(account.minimumBalance)) {
      await t.rollback();
      return res.status(400).json({ success: false, message: `Minimum balance ₹${account.minimumBalance} must be maintained` });
    }

    account.balance = afterBalance;
    await account.save({ transaction: t });

    const txn = await Transaction.create({
      fromAccountId: accountId,
      type: 'withdrawal',
      amount: parseFloat(amount),
      description: description || 'Cash Withdrawal',
      balanceAfter: account.balance,
      status: 'completed',
    }, { transaction: t });

    await t.commit();
    res.json({ success: true, message: `₹${amount} withdrawn successfully`, transaction: txn, balance: account.balance });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/transactions/transfer
const transfer = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { fromAccountId, toAccountNumber, amount, description } = req.body;
    if (!amount || amount <= 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }

    const fromAccount = await Account.findOne({ where: { id: fromAccountId, userId: req.user.id }, transaction: t });
    if (!fromAccount) { await t.rollback(); return res.status(404).json({ success: false, message: 'Source account not found' }); }
    if (parseFloat(fromAccount.balance) < parseFloat(amount)) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Insufficient balance' });
    }

    const toAccount = await Account.findOne({ where: { accountNumber: toAccountNumber }, transaction: t });
    if (!toAccount) { await t.rollback(); return res.status(404).json({ success: false, message: 'Destination account not found' }); }
    if (fromAccount.id === toAccount.id) { await t.rollback(); return res.status(400).json({ success: false, message: 'Cannot transfer to same account' }); }

    fromAccount.balance = parseFloat(fromAccount.balance) - parseFloat(amount);
    toAccount.balance   = parseFloat(toAccount.balance)   + parseFloat(amount);
    await fromAccount.save({ transaction: t });
    await toAccount.save({ transaction: t });

    const txn = await Transaction.create({
      fromAccountId: fromAccount.id,
      toAccountId:   toAccount.id,
      type: 'transfer',
      amount: parseFloat(amount),
      description: description || 'Fund Transfer',
      balanceAfter: fromAccount.balance,
      status: 'completed',
    }, { transaction: t });

    await t.commit();
    res.json({ success: true, message: `₹${amount} transferred successfully`, transaction: txn });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/transactions/history?accountId=x&page=1&limit=10
const getTransactionHistory = async (req, res) => {
  try {
    const { accountId, page = 1, limit = 10 } = req.query;
    const account = await Account.findOne({ where: { id: accountId, userId: req.user.id } });
    if (!account) return res.status(404).json({ success: false, message: 'Account not found' });

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows: transactions } = await Transaction.findAndCountAll({
      where: {
        [Op.or]: [{ fromAccountId: accountId }, { toAccountId: accountId }],
      },
      include: [
        { model: Account, as: 'fromAccount', attributes: ['id', 'accountNumber'] },
        { model: Account, as: 'toAccount',   attributes: ['id', 'accountNumber'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({ success: true, transactions, total: count, page: parseInt(page), pages: Math.ceil(count / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/transactions/all  (admin)
const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      include: [
        { model: Account, as: 'fromAccount', attributes: ['id', 'accountNumber'] },
        { model: Account, as: 'toAccount',   attributes: ['id', 'accountNumber'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: 200,
    });
    res.json({ success: true, count: transactions.length, transactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/transactions  (current user के सभी accounts के transactions)
const getMyTransactions = async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    const userAccounts = await Account.findAll({ where: { userId: req.user.id }, attributes: ['id'] });
    const accountIds = userAccounts.map(a => a.id);

    const transactions = await Transaction.findAll({
      where: {
        [Op.or]: [
          { fromAccountId: { [Op.in]: accountIds } },
          { toAccountId:   { [Op.in]: accountIds } },
        ],
      },
      include: [
        { model: Account, as: 'fromAccount', attributes: ['id', 'accountNumber'] },
        { model: Account, as: 'toAccount',   attributes: ['id', 'accountNumber'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
    });

    res.json({ success: true, transactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  deposit,
  withdraw,
  transfer,
  getTransactionHistory,
  getAllTransactions,
  getMyTransactions,
};