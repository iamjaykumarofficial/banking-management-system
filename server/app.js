const express      = require('express');
const cors         = require('cors');
const helmet       = require('helmet');
const morgan       = require('morgan');
const cookieParser = require('cookie-parser');
  const voucherRoutes = require('./routes/voucherRoutes');
require('dotenv').config();

const authRoutes        = require('./routes/authRoutes');
const userRoutes        = require('./routes/userRoutes');
const accountRoutes     = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const loanRoutes        = require('./routes/loanRoutes');
const adminRoutes       = require('./routes/adminRoutes');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));
app.use('/uploads', express.static('uploads'));

app.use('/api/auth',         authRoutes);
app.use('/api/users',        userRoutes);
app.use('/api/accounts',     accountRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/loans',        loanRoutes);
app.use('/api/admin',        adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/vouchers', voucherRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'OK', db: 'MySQL', orm: 'Sequelize' }));

app.use(notFound);
app.use(errorHandler);

module.exports = app;