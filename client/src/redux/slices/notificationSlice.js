import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

export const fetchNotifications = createAsyncThunk('notifications/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get('/notifications');
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const markAsRead = createAsyncThunk('notifications/markRead', async (id, { rejectWithValue }) => {
  try {
    await axios.put(`/notifications/${id}/read`);
    return id;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const markAllAsRead = createAsyncThunk('notifications/markAllRead', async (_, { rejectWithValue }) => {
  try {
    await axios.put('/notifications/read-all');
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { notifications: [], unreadCount: 0, loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (s, a) => {
        s.notifications = a.payload.notifications || [];
        s.unreadCount = a.payload.unreadCount || 0;
        s.loading = false;
      })
      .addCase(fetchNotifications.pending, (s) => { s.loading = true; })
      .addCase(fetchNotifications.rejected, (s) => { s.loading = false; })
      .addCase(markAsRead.fulfilled, (s, a) => {
        const n = s.notifications.find(n => n.id === a.payload);
        if (n && !n.isRead) { n.isRead = true; s.unreadCount = Math.max(0, s.unreadCount - 1); }
      })
      .addCase(markAllAsRead.fulfilled, (s) => {
        s.notifications.forEach(n => n.isRead = true);
        s.unreadCount = 0;
      });
  },
});

export default notificationSlice.reducer;