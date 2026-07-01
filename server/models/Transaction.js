const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  fromAccountId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  toAccountId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM(
      'deposit',
      'withdrawal',
      'transfer',
      'loan_disbursement',
      'emi_payment',
      'interest',
      'voucher_purchase',
      'voucher_redemption'
    ),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    validate: { min: 1 },
  },
  description: {
    type: DataTypes.STRING(255),
    defaultValue: '',
  },
  status: {
    type: DataTypes.ENUM('pending', 'completed', 'failed'),
    defaultValue: 'completed',
  },
  referenceId: {
    type: DataTypes.STRING(50),
    unique: true,
  },
  balanceAfter: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: true,
  },
  category: {
    type: DataTypes.STRING(50),
    defaultValue: 'general',
  },
}, {
  tableName: 'transactions',
  timestamps: true,
  hooks: {
    beforeCreate: (txn) => {
      if (!txn.referenceId) {
        txn.referenceId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
      }
    },
  },
});

module.exports = Transaction;