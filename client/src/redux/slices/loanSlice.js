import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchMyLoans = createAsyncThunk('loans/fetchMyLoans', async () => {
  const { data } = await axios.get('/loans/my');
  return data;
});

export const applyLoan = createAsyncThunk('loans/apply', async (loanData) => {
  const { data } = await axios.post('/loans', loanData);
  return data;
});

const loanSlice = createSlice({
  name: 'loans',
  initialState: { loans: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyLoans.fulfilled, (state, action) => {
        state.loans = action.payload;
        state.loading = false;
      })
      .addCase(fetchMyLoans.pending, (state) => { state.loading = true; })
      .addCase(applyLoan.fulfilled, (state, action) => {
        state.loans.push(action.payload);
      });
  },
});

export default loanSlice.reducer;