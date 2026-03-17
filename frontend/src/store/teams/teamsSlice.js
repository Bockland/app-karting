import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ApiClient } from '../../backend/ApiClient';

const api = new ApiClient();

export const fetchTeams = createAsyncThunk('teams/fetchAll', async () => {
  return api.get('/teams');
});

export const createTeam = createAsyncThunk('teams/create', async (data) => {
  return api.post('/teams', data);
});

export const updateTeam = createAsyncThunk('teams/update', async ({ id, data }) => {
  return api.put(`/teams/${id}`, data);
});

export const deleteTeam = createAsyncThunk('teams/delete', async (id) => {
  await api.delete(`/teams/${id}`);
  return id;
});

const teamsSlice = createSlice({
  name: 'teams',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeams.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTeams.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.data; })
      .addCase(fetchTeams.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(createTeam.fulfilled, (state, action) => { state.items.push(action.payload.data); })
      .addCase(updateTeam.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t._id === action.payload.data._id);
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      .addCase(deleteTeam.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      });
  },
});

export default teamsSlice.reducer;
