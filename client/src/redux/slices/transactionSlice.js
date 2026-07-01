import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchTransactions = createAsyncThunk('transaction/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const { data } = await axios.get('/transactions', { params });
    return data.transactions;
  } catch (err) { return rejectWithValue(err.message); }
});

export const transferMoney = createAsyncThunk('transaction/transfer', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/transactions/transfer', payload);
    return data.transaction;
  } catch (err) { return rejectWithValue(err.message); }
});

export const depositMoney = createAsyncThunk('transaction/deposit', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/transactions/deposit', payload);
    return data.transaction;
  } catch (err) { return rejectWithValue(err.message); }
});

export const withdrawMoney = createAsyncThunk('transaction/withdraw', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/transactions/withdraw', payload);
    return data.transaction;
  } catch (err) { return rejectWithValue(err.message); }
});

const transactionSlice = createSlice({
  name: 'transaction',
  initialState: { transactions: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending,   (s)    => { s.loading = true; })
      .addCase(fetchTransactions.fulfilled, (s, a) => { s.loading = false; s.transactions = a.payload; })
      .addCase(fetchTransactions.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(transferMoney.pending,       (s)    => { s.loading = true; })
      .addCase(transferMoney.fulfilled,     (s, a) => { s.loading = false; s.transactions.unshift(a.payload); })
      .addCase(transferMoney.rejected,      (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(depositMoney.pending,        (s)    => { s.loading = true; })
      .addCase(depositMoney.fulfilled,      (s, a) => { s.loading = false; s.transactions.unshift(a.payload); })
      .addCase(depositMoney.rejected,       (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(withdrawMoney.pending,       (s)    => { s.loading = true; })
      .addCase(withdrawMoney.fulfilled,     (s, a) => { s.loading = false; s.transactions.unshift(a.payload); })
      .addCase(withdrawMoney.rejected,      (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export default transactionSlice.reducer;