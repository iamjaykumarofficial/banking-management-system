import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchMyTransactions = createAsyncThunk('transactions/fetchMyTransactions', async () => {
  const { data } = await axios.get('/transactions');
  return data;
});

export const depositMoney = createAsyncThunk('transactions/deposit', async ({ accountNumber, amount }) => {
  const { data } = await axios.post('/transactions/deposit', { accountNumber, amount });
  return data;
});

export const withdrawMoney = createAsyncThunk('transactions/withdraw', async ({ accountNumber, amount }) => {
  const { data } = await axios.post('/transactions/withdraw', { accountNumber, amount });
  return data;
});

export const transferFunds = createAsyncThunk('transactions/transfer', async ({ fromAccount, toAccount, amount }) => {
  const { data } = await axios.post('/transactions/transfer', { fromAccount, toAccount, amount });
  return data;
});

const transactionSlice = createSlice({
  name: 'transactions',
  initialState: { transactions: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload;
        state.loading = false;
      })
      .addCase(fetchMyTransactions.pending, (state) => { state.loading = true; })
      .addCase(depositMoney.fulfilled, (state, action) => {
        state.transactions.unshift(action.payload);
      })
      .addCase(withdrawMoney.fulfilled, (state, action) => {
        state.transactions.unshift(action.payload);
      })
      .addCase(transferFunds.fulfilled, (state, action) => {
        state.transactions.unshift(action.payload);
      });
  },
});

export default transactionSlice.reducer;