// models/Voucher.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Voucher = sequelize.define('Voucher', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  code: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
  },
  createdByUserId:   { type: DataTypes.INTEGER, allowNull: false },
  fromAccountId:     { type: DataTypes.INTEGER, allowNull: false },
  amount:            { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  message:           { type: DataTypes.STRING(255), allowNull: true },
  status: {
    type: DataTypes.ENUM('active', 'redeemed', 'expired', 'cancelled'),
    defaultValue: 'active',
  },
  redeemedByUserId:  { type: DataTypes.INTEGER, allowNull: true },
  redeemedAccountId: { type: DataTypes.INTEGER, allowNull: true },
  redeemedAt:        { type: DataTypes.DATE, allowNull: true },
  expiresAt:         { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'vouchers',
  timestamps: true,
});

module.exports = Voucher;