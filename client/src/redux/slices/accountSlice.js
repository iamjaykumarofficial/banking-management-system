import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchAccounts = createAsyncThunk('account/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get('/accounts');
    return data.accounts;
  } catch (err) { return rejectWithValue(err.message); }
});

export const createAccount = createAsyncThunk('account/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/accounts', payload);
    return data.account;
  } catch (err) { return rejectWithValue(err.message); }
});

const accountSlice = createSlice({
  name: 'account',
  initialState: { accounts: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccounts.pending,   (s)    => { s.loading = true; })
      .addCase(fetchAccounts.fulfilled, (s, a) => { s.loading = false; s.accounts = a.payload; })
      .addCase(fetchAccounts.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(createAccount.pending,   (s)    => { s.loading = true; })
      .addCase(createAccount.fulfilled, (s, a) => { s.loading = false; s.accounts.push(a.payload); })
      .addCase(createAccount.rejected,  (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export default accountSlice.reducer;