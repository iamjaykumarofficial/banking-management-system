import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/slices/authSlice';
import accountReducer from '../redux/slices/accountSlice';
import transactionReducer from '../redux/slices/transactionSlice';
import loanReducer from '../redux/slices/loanSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    accounts: accountReducer,
    transactions: transactionReducer,
    loans: loanReducer,
  },
});

// Also default export (helps with some Vite setups)
export default store;