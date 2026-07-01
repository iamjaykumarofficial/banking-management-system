const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Account = sequelize.define('Account', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  accountNumber: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
  },
  accountType: {
    type: DataTypes.ENUM('savings', 'current', 'salary'),
    defaultValue: 'savings',
  },
  balance: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0.00,
    validate: { min: 0 },
  },
  currency: {
    type: DataTypes.STRING(5),
    defaultValue: 'INR',
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  ifscCode: {
    type: DataTypes.STRING(15),
    defaultValue: 'NEXB0001234',
  },
  branchName: {
    type: DataTypes.STRING(100),
    defaultValue: 'Main Branch',
  },
  interestRate: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 4.00,
  },
  minimumBalance: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 1000.00,
  },
}, {
  tableName: 'accounts',
  timestamps: true,
});

module.exports = Account;