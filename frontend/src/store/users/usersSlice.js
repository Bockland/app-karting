import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ApiClient } from '../../backend/ApiClient';

const api = new ApiClient();

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => {
  return api.get('/users');
});

export const fetchUserById = createAsyncThunk('users/fetchById', async (id) => {
  return api.get(`/users/${id}`);
});

export const createUser = createAsyncThunk('users/create', async (data) => {
  return api.post('/auth/register', data);
});

export const updateUser = createAsyncThunk('users/update', async ({ id, data }) => {
  return api.put(`/users/${id}`, data);
});

export const deleteUser = createAsyncThunk('users/delete', async (id) => {
  await api.delete(`/users/${id}`);
  return id;
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], current: null, loading: false, error: null },
  reducers: {
    clearCurrentUser: (state) => { state.current = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.data; })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(fetchUserById.pending, (state) => { state.loading = true; })
      .addCase(fetchUserById.fulfilled, (state, action) => { state.loading = false; state.current = action.payload.data; })
      .addCase(fetchUserById.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(createUser.fulfilled, (state, action) => { state.items.push(action.payload.data?.user || action.payload.data); })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u._id === action.payload.data._id);
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.items = state.items.filter((u) => u._id !== action.payload);
      });
  },
});

export const { clearCurrentUser } = usersSlice.actions;
export default usersSlice.reducer;
