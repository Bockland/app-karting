import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ApiClient } from '../../backend/ApiClient';

const api = new ApiClient();

export const fetchPilots = createAsyncThunk('pilots/fetchAll', async () => {
  return api.get('/pilots');
});

export const createPilot = createAsyncThunk('pilots/create', async (data) => {
  return api.post('/pilots', data);
});

export const updatePilot = createAsyncThunk('pilots/update', async ({ id, data }) => {
  return api.put(`/pilots/${id}`, data);
});

export const deletePilot = createAsyncThunk('pilots/delete', async (id) => {
  await api.delete(`/pilots/${id}`);
  return id;
});

const pilotsSlice = createSlice({
  name: 'pilots',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPilots.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchPilots.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.data; })
      .addCase(fetchPilots.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(createPilot.fulfilled, (state, action) => { state.items.push(action.payload.data); })
      .addCase(updatePilot.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p._id === action.payload.data._id);
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      .addCase(deletePilot.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p._id !== action.payload);
      });
  },
});

export default pilotsSlice.reducer;
