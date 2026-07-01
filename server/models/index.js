const { sequelize } = require('../config/db');
const User         = require('./User');
const Account      = require('./Account');
const Transaction  = require('./Transaction');
const Loan         = require('./Loan');
const Card         = require('./Card');
const Notification = require('./Notification');
const Voucher      = require('./Voucher');

// User → Accounts
User.hasMany(Account,       { foreignKey: 'userId', as: 'accounts' });
Account.belongsTo(User,     { foreignKey: 'userId', as: 'user' });

// User → Loans
User.hasMany(Loan,          { foreignKey: 'userId', as: 'loans' });
Loan.belongsTo(User,        { foreignKey: 'userId', as: 'user' });

// Account → Loans
Account.hasMany(Loan,       { foreignKey: 'accountId', as: 'loans' });
Loan.belongsTo(Account,     { foreignKey: 'accountId', as: 'account' });

// Account → Cards
Account.hasMany(Card,       { foreignKey: 'accountId', as: 'cards' });
Card.belongsTo(Account,     { foreignKey: 'accountId', as: 'account' });

// User → Cards
User.hasMany(Card,          { foreignKey: 'userId', as: 'cards' });
Card.belongsTo(User,        { foreignKey: 'userId', as: 'user' });

// Transactions
Account.hasMany(Transaction, { foreignKey: 'fromAccountId', as: 'sentTransactions' });
Account.hasMany(Transaction, { foreignKey: 'toAccountId',   as: 'receivedTransactions' });
Transaction.belongsTo(Account, { foreignKey: 'fromAccountId', as: 'fromAccount' });
Transaction.belongsTo(Account, { foreignKey: 'toAccountId',   as: 'toAccount' });

// User → Notifications
User.hasMany(Notification,   { foreignKey: 'userId', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Vouchers (constraints: false — avoids FK conflict with existing tables)
User.hasMany(Voucher,    { foreignKey: 'createdByUserId',   as: 'createdVouchers',  constraints: false });
Voucher.belongsTo(User,  { foreignKey: 'createdByUserId',   as: 'creator',          constraints: false });
User.hasMany(Voucher,    { foreignKey: 'redeemedByUserId',  as: 'redeemedVouchers', constraints: false });
Voucher.belongsTo(User,  { foreignKey: 'redeemedByUserId',  as: 'redeemer',         constraints: false });
Account.hasMany(Voucher, { foreignKey: 'fromAccountId',     as: 'issuedVouchers',   constraints: false });
Voucher.belongsTo(Account,{ foreignKey: 'fromAccountId',    as: 'fromAccount',      constraints: false });
Account.hasMany(Voucher, { foreignKey: 'redeemedAccountId', as: 'creditedVouchers', constraints: false });
Voucher.belongsTo(Account,{ foreignKey: 'redeemedAccountId',as: 'redeemedAccount',  constraints: false });

module.exports = { sequelize, User, Account, Transaction, Loan, Card, Notification, Voucher };