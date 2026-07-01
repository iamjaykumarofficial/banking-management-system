// controllers/voucherController.js
const { sequelize } = require('../config/db');
const { Account, Transaction, Voucher, User } = require('../models');

// Generate a random unique voucher code like NXB-A1B2C3D4
const generateCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no confusing chars (0,O,1,I)
  let code = 'NXB-';
  for (let i = 0; i < 8; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
};

// POST /api/vouchers/generate
const generateVoucher = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    console.log('VOUCHER BODY:', req.body)
    const { accountId, amount, message } = req.body;
    const accId = parseInt(accountId)

    if (!amount || amount <= 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }
    if (amount < 10) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Minimum voucher amount is ₹10' });
    }

    const account = await Account.findOne({ where: { id: accId, userId: req.user.id }, transaction: t });
    if (!account) { await t.rollback(); return res.status(404).json({ success: false, message: 'Account not found' }); }
    if (parseFloat(account.balance) < parseFloat(amount)) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Insufficient balance' });
    }

    // Ensure unique code (retry a couple of times in the rare case of collision)
    let code;
    for (let i = 0; i < 5; i++) {
      const candidate = generateCode();
      const exists = await Voucher.findOne({ where: { code: candidate }, transaction: t });
      if (!exists) { code = candidate; break; }
    }
    if (!code) { await t.rollback(); return res.status(500).json({ success: false, message: 'Could not generate unique code, try again' }); }

    account.balance = parseFloat(account.balance) - parseFloat(amount);
    await account.save({ transaction: t });

    await Transaction.create({
      fromAccountId: accId,
      type: 'voucher_purchase',
      amount: parseFloat(amount),
      description: `Gift voucher ${code} created`,
      balanceAfter: account.balance,
      status: 'completed',
    }, { transaction: t });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 90); // valid for 90 days

    const voucher = await Voucher.create({
      code,
      createdByUserId: req.user.id,
      fromAccountId: accId,
      amount: parseFloat(amount),
      message: message || null,
      status: 'active',
      expiresAt,
    }, { transaction: t });

    await t.commit();
    res.status(201).json({ success: true, message: 'Voucher created successfully', voucher });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/vouchers/redeem
const redeemVoucher = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { code, accountId } = req.body;
    if (!code) { await t.rollback(); return res.status(400).json({ success: false, message: 'Enter a voucher code' }); }

    const voucher = await Voucher.findOne({ where: { code: code.trim().toUpperCase() }, transaction: t });
    if (!voucher) { await t.rollback(); return res.status(404).json({ success: false, message: 'Invalid voucher code' }); }
    if (voucher.status !== 'active') {
      await t.rollback();
      return res.status(400).json({ success: false, message: `Voucher already ${voucher.status}` });
    }
    if (voucher.expiresAt && new Date(voucher.expiresAt) < new Date()) {
      voucher.status = 'expired';
      await voucher.save({ transaction: t });
      await t.commit();
      return res.status(400).json({ success: false, message: 'Voucher has expired' });
    }

    const account = await Account.findOne({ where: { id: accountId, userId: req.user.id }, transaction: t });
    if (!account) { await t.rollback(); return res.status(404).json({ success: false, message: 'Account not found' }); }

    account.balance = parseFloat(account.balance) + parseFloat(voucher.amount);
    await account.save({ transaction: t });

    await Transaction.create({
      toAccountId: accountId,
      type: 'voucher_redemption',
      amount: parseFloat(voucher.amount),
      description: `Gift voucher ${voucher.code} redeemed`,
      balanceAfter: account.balance,
      status: 'completed',
    }, { transaction: t });

    voucher.status = 'redeemed';
    voucher.redeemedByUserId = req.user.id;
    voucher.redeemedAccountId = accountId;
    voucher.redeemedAt = new Date();
    await voucher.save({ transaction: t });

    await t.commit();
    res.json({ success: true, message: `₹${voucher.amount} credited successfully`, voucher, balance: account.balance });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/vouchers/my  (vouchers I created + vouchers I redeemed)
const getMyVouchers = async (req, res) => {
  try {
    const created = await Voucher.findAll({
      where: { createdByUserId: req.user.id },
      include: [{ model: User, as: 'redeemer', attributes: ['firstName', 'lastName', 'email'] }],
      order: [['createdAt', 'DESC']],
    });
    const redeemed = await Voucher.findAll({
      where: { redeemedByUserId: req.user.id },
      include: [{ model: User, as: 'creator', attributes: ['firstName', 'lastName', 'email'] }],
      order: [['redeemedAt', 'DESC']],
    });
    res.json({ success: true, created, redeemed });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { generateVoucher, redeemVoucher, getMyVouchers };