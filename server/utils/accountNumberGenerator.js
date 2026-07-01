// utils/accountNumberGenerator.js
const { Account } = require('../models');

const generateAccountNumber = async () => {
  let accountNumber;
  let exists = true;
  while (exists) {
    accountNumber = '10' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 100);
    const found = await Account.findOne({ where: { accountNumber } });
    exists = !!found;
  }
  return accountNumber;
};

module.exports = generateAccountNumber;