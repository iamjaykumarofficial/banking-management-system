const { sequelize } = require('../config/db');
const { User, Account, Transaction, Loan } = require('../models');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count({ where: { role: 'user' } });
    const activeUsers = await User.count({ where: { role: 'user', isActive: true } });
    const totalAccounts = await Account.count();
    const totalLoans = await Loan.count();
    const pendingLoans = await Loan.count({ where: { status: 'pending' } });

    const [[balanceRow]] = await sequelize.query('SELECT COALESCE(SUM(balance),0) AS total FROM accounts');
    const [[txnRow]] = await sequelize.query('SELECT COALESCE(SUM(amount),0) AS total FROM transactions');

    const totalBalance = parseFloat(balanceRow?.total) || 0;
    const totalTransactions = parseFloat(txnRow?.total) || 0;

    const recentTransactions = await Transaction.findAll({
      include: [
        { model: Account, as: 'fromAccount', attributes: ['accountNumber'] },
        { model: Account, as: 'toAccount', attributes: ['accountNumber'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: 5,
    });

    const recentUsers = await User.findAll({
      where: { role: 'user' },
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']],
      limit: 5,
    });

    res.json({
      success: true,
      stats: {
        totalUsers,
        activeUsers,
        totalAccounts,
        totalLoans,
        pendingLoans,
        totalBalance,
        totalTransactions,
      },
      recentTransactions,
      recentUsers,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getDashboardStats };