import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchLoans = createAsyncThunk('loan/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get('/loans');
    return data.loans || [];    // 👈 null safety
  } catch (err) { 
    return rejectWithValue(err.response?.data?.message || err.message); 
  }
});

export const applyLoan = createAsyncThunk('loan/apply', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/loans/apply', payload);
    return data.loan;
  } catch (err) { return rejectWithValue(err.message); }
});

const loanSlice = createSlice({
  name: 'loan',
  initialState: { loans: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoans.pending,   (s)    => { s.loading = true; })
      .addCase(fetchLoans.fulfilled, (s, a) => { 
        s.loading = false; 
        s.loans = a.payload || [];    // 👈 null safety
      })
      .addCase(fetchLoans.rejected,  (s, a) => { 
        s.loading = false; 
        s.error = a.payload;
        s.loans = s.loans || [];      // 👈 previous data रखें, null नहीं करें
      })
      .addCase(applyLoan.pending,    (s)    => { s.loading = true; })
      .addCase(applyLoan.fulfilled,  (s, a) => { s.loading = false; s.loans.unshift(a.payload); })
      .addCase(applyLoan.rejected,   (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export default loanSlice.reducer;