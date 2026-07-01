// controllers/loanController.js
const { sequelize } = require('../config/db');
const { Loan, Account, Transaction, User } = require('../models');

// Helper: EMI calculation
const calcEMI = (principal, annualRate, months) => {
  const r = annualRate / (12 * 100);
  if (r === 0) return principal / months;
  const emi = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  return Math.round(emi * 100) / 100;
};

const INTEREST_RATES = {
  personal: 14,
  home: 8.5,
  car: 10,
  education: 9,
  business: 12,
};

// POST /api/loans/apply
const applyLoan = async (req, res) => {
  try {
    const { accountId, loanType, amount, tenure, purpose } = req.body;
    const account = await Account.findOne({
      where: { id: accountId, userId: req.user.id },
    });
    if (!account) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    const rate = INTEREST_RATES[loanType] || 12;
    const emi = calcEMI(parseFloat(amount), rate, parseInt(tenure));
    const total = Math.round(emi * tenure * 100) / 100;

    const loan = await Loan.create({
      userId: req.user.id,
      accountId,
      loanType,
      amount: parseFloat(amount),
      interestRate: rate,
      tenure: parseInt(tenure),
      emi,
      totalAmount: total,
      remainingAmount: total,
      totalEmis: parseInt(tenure),
      purpose,
    });

    res.status(201).json({
      success: true,
      message: 'Loan application submitted successfully',
      loan,
    });
  } catch (err) {
    console.error('APPLY LOAN ERROR:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/loans (my loans)
const getMyLoans = async (req, res) => {
  try {
    const loans = await Loan.findAll({
      where: { userId: req.user.id },
      include: [{ model: Account, as: 'account', attributes: ['id', 'accountNumber', 'accountType'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, loans });
  } catch (err) {
    console.error('GET MY LOANS ERROR:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/loans/all (admin)
const getAllLoans = async (req, res) => {
  try {
    const loans = await Loan.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Account, as: 'account', attributes: ['id', 'accountNumber'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, count: loans.length, loans });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/loans/:id/approve (admin)
const approveLoan = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const loan = await Loan.findByPk(req.params.id, { transaction: t });
    if (!loan) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Loan not found' });
    }
    if (loan.status !== 'pending') {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Loan already processed' });
    }

    const account = await Account.findByPk(loan.accountId, { transaction: t });
    if (!account) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    account.balance = parseFloat(account.balance) + parseFloat(loan.amount);
    await account.save({ transaction: t });

    await Transaction.create(
      {
        toAccountId: loan.accountId,
        type: 'loan_disbursement',
        amount: parseFloat(loan.amount),
        description: `${loan.loanType} loan disbursement`,
        balanceAfter: account.balance,
        status: 'completed',
      },
      { transaction: t }
    );

    loan.status = 'active';
    loan.disbursedAt = new Date();
    const nextEmi = new Date();
    nextEmi.setMonth(nextEmi.getMonth() + 1);
    loan.nextEmiDate = nextEmi.toISOString().split('T')[0];
    await loan.save({ transaction: t });

    await t.commit();
    res.json({
      success: true,
      message: 'Loan approved & disbursed to account',
      loan,
    });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/loans/:id/reject (admin)
const rejectLoan = async (req, res) => {
  try {
    const loan = await Loan.findByPk(req.params.id);
    if (!loan) {
      return res.status(404).json({ success: false, message: 'Loan not found' });
    }
    if (loan.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Loan already processed' });
    }
    loan.status = 'rejected';
    await loan.save();
    res.json({ success: true, message: 'Loan rejected', loan });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { applyLoan, getMyLoans, getAllLoans, approveLoan, rejectLoan };