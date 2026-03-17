import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ApiClient } from '../../backend/ApiClient';

const api = new ApiClient();

export const fetchScoreConfigs = createAsyncThunk('scoreConfigs/fetchAll', async () => {
  return api.get('/score-configs');
});

export const createScoreConfig = createAsyncThunk('scoreConfigs/create', async (data) => {
  return api.post('/score-configs', data);
});

export const updateScoreConfig = createAsyncThunk('scoreConfigs/update', async ({ id, data }) => {
  return api.put(`/score-configs/${id}`, data);
});

export const deleteScoreConfig = createAsyncThunk('scoreConfigs/delete', async (id) => {
  await api.delete(`/score-configs/${id}`);
  return id;
});

const scoreConfigsSlice = createSlice({
  name: 'scoreConfigs',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchScoreConfigs.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchScoreConfigs.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.data; })
      .addCase(fetchScoreConfigs.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(createScoreConfig.fulfilled, (state, action) => { state.items.push(action.payload.data); })
      .addCase(updateScoreConfig.fulfilled, (state, action) => {
        const idx = state.items.findIndex((s) => s._id === action.payload.data._id);
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      .addCase(deleteScoreConfig.fulfilled, (state, action) => {
        state.items = state.items.filter((s) => s._id !== action.payload);
      });
  },
});

export default scoreConfigsSlice.reducer;
