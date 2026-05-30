import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchMyAccounts = createAsyncThunk('accounts/fetchMyAccounts', async () => {
  const { data } = await axios.get('/accounts/my');
  return data;
});

export const createAccount = createAsyncThunk('accounts/createAccount', async ({ type }) => {
  const { data } = await axios.post('/accounts', { type });
  return data;
});

export const fetchDebitCard = createAsyncThunk('accounts/fetchDebitCard', async () => {
  const { data } = await axios.get('/cards/debit');
  return data;
});

export const fetchCreditCard = createAsyncThunk('accounts/fetchCreditCard', async () => {
  const { data } = await axios.get('/cards/credit');
  return data;
});

const accountSlice = createSlice({
  name: 'accounts',
  initialState: { accounts: [], loading: false, debitCard: null, creditCard: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyAccounts.fulfilled, (state, action) => {
        state.accounts = action.payload;
        state.loading = false;
      })
      .addCase(fetchMyAccounts.pending, (state) => { state.loading = true; })
      .addCase(createAccount.fulfilled, (state, action) => {
        state.accounts.push(action.payload);
      })
      .addCase(fetchDebitCard.fulfilled, (state, action) => {
        state.debitCard = action.payload;
      })
      .addCase(fetchCreditCard.fulfilled, (state, action) => {
        state.creditCard = action.payload;
      });
  },
});

export default accountSlice.reducer;