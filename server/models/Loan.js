// models/Loan.js (Keep this one)
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Loan = sequelize.define('Loan', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId:    { type: DataTypes.INTEGER, allowNull: false },
  accountId: { type: DataTypes.INTEGER, allowNull: false },
  loanType: {
    type: DataTypes.ENUM('personal', 'home', 'car', 'education', 'business'),
    allowNull: false,
  },
  amount:          { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  interestRate:    { type: DataTypes.DECIMAL(5, 2),  allowNull: false },
  tenure:          { type: DataTypes.INTEGER,         allowNull: false },
  emi:             { type: DataTypes.DECIMAL(12, 2),  allowNull: true  },
  totalAmount:     { type: DataTypes.DECIMAL(15, 2),  allowNull: true  },
  paidAmount:      { type: DataTypes.DECIMAL(15, 2),  defaultValue: 0  },
  remainingAmount: { type: DataTypes.DECIMAL(15, 2),  allowNull: true  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected', 'active', 'closed'),
    defaultValue: 'pending',
  },
  purpose:     { type: DataTypes.STRING(255), allowNull: true },
  disbursedAt: { type: DataTypes.DATE,        allowNull: true },
  nextEmiDate: { type: DataTypes.DATEONLY,    allowNull: true },
  emisPaid:    { type: DataTypes.INTEGER,     defaultValue: 0 },
  totalEmis:   { type: DataTypes.INTEGER,     allowNull: true },
}, {
  tableName: 'loans',
  timestamps: true,
});

module.exports = Loan;