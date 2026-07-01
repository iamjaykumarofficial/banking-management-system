import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

const savedUser  = JSON.parse(localStorage.getItem('novabanc_user') || 'null');
const savedToken = localStorage.getItem('novabanc_token') || null;

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/auth/login', credentials);
    localStorage.setItem('novabanc_token', data.token);
    localStorage.setItem('novabanc_user',  JSON.stringify(data.user));
    return data;
  } catch (err) {
    return rejectWithValue(err.message || 'Login failed');
  }
});

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await axios.post('/auth/register', userData);
    localStorage.setItem('novabanc_token', data.token);
    localStorage.setItem('novabanc_user',  JSON.stringify(data.user));
    return data;
  } catch (err) {
    return rejectWithValue(err.message || 'Registration failed');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser, token: savedToken, loading: false, error: null },
  reducers: {
    logout(state) {
      state.user  = null;
      state.token = null;
      localStorage.removeItem('novabanc_token');
      localStorage.removeItem('novabanc_user');
    },
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    const pending  = (state)        => { state.loading = true;  state.error = null; };
    const rejected = (state, action)=> { state.loading = false; state.error = action.payload; };

    builder
      .addCase(loginUser.pending,    pending)
      .addCase(loginUser.rejected,   rejected)
      .addCase(loginUser.fulfilled,  (state, { payload }) => {
        state.loading = false;
        state.user    = payload.user;
        state.token   = payload.token;
      })
      .addCase(registerUser.pending,    pending)
      .addCase(registerUser.rejected,   rejected)
      .addCase(registerUser.fulfilled,  (state, { payload }) => {
        state.loading = false;
        state.user    = payload.user;
        state.token   = payload.token;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;