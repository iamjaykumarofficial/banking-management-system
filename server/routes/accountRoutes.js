const express = require('express');
const r = express.Router();
const { createAccount, getMyAccounts, getAccount, getAllAccounts, toggleAccount, closeAccount } = require('../controllers/accountController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

r.post('/',              protect, createAccount);
r.get('/',               protect, getMyAccounts);
r.get('/all',            protect, adminOnly, getAllAccounts);
r.get('/:id',            protect, getAccount);
r.put('/:id/toggle',     protect, adminOnly, toggleAccount);
r.delete('/:id',         protect, closeAccount);

module.exports = r;