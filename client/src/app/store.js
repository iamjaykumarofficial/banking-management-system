import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/slices/authSlice';
import accountReducer from '../redux/slices/accountSlice';
import loanReducer from '../redux/slices/loanSlice';
import transactionReducer from '../redux/slices/transactionSlice';
import notificationReducer from '../redux/slices/notificationSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    accounts: accountReducer,
    loans: loanReducer,
    transactions: transactionReducer,
    notifications: notificationReducer,
  },
});

export default store;