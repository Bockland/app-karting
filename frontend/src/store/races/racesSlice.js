import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ApiClient } from '../../backend/ApiClient';

const api = new ApiClient();

export const fetchRaces = createAsyncThunk('races/fetchAll', async () => {
  return api.get('/races');
});

export const fetchRaceById = createAsyncThunk('races/fetchById', async (id) => {
  return api.get(`/races/${id}`);
});

export const createRace = createAsyncThunk('races/create', async (data) => {
  return api.post('/races', data);
});

export const updateRace = createAsyncThunk('races/update', async ({ id, data }) => {
  return api.put(`/races/${id}`, data);
});

export const deleteRace = createAsyncThunk('races/delete', async (id) => {
  await api.delete(`/races/${id}`);
  return id;
});

export const updateParticipants = createAsyncThunk('races/updateParticipants', async ({ id, participants }) => {
  return api.put(`/races/${id}/participants`, { participants });
});

export const reorderParticipants = createAsyncThunk('races/reorderParticipants', async ({ id, orderedPilotIds }) => {
  return api.put(`/races/${id}/participants/reorder`, { orderedPilotIds });
});

export const finalizeRace = createAsyncThunk('races/finalize', async (id) => {
  return api.put(`/races/${id}/finalize`);
});

export const fetchRaceResults = createAsyncThunk('races/fetchResults', async (raceId) => {
  return api.get(`/race-results/race/${raceId}`);
});

const racesSlice = createSlice({
  name: 'races',
  initialState: { items: [], current: null, results: [], loading: false, error: null },
  reducers: {
    clearCurrent: (state) => { state.current = null; state.results = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRaces.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchRaces.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.data; })
      .addCase(fetchRaces.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(fetchRaceById.pending, (state) => { state.loading = true; })
      .addCase(fetchRaceById.fulfilled, (state, action) => { state.loading = false; state.current = action.payload.data; })
      .addCase(fetchRaceById.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(createRace.fulfilled, (state, action) => { state.items.push(action.payload.data); })
      .addCase(updateRace.fulfilled, (state, action) => {
        const idx = state.items.findIndex((r) => r._id === action.payload.data._id);
        if (idx !== -1) state.items[idx] = action.payload.data;
        if (state.current?._id === action.payload.data._id) state.current = action.payload.data;
      })
      .addCase(deleteRace.fulfilled, (state, action) => {
        state.items = state.items.filter((r) => r._id !== action.payload);
      })
      .addCase(updateParticipants.fulfilled, (state, action) => {
        state.current = action.payload.data;
      })
      .addCase(reorderParticipants.fulfilled, (state, action) => {
        state.current = action.payload.data;
      })
      .addCase(finalizeRace.fulfilled, (state, action) => {
        state.current = action.payload.data;
        const idx = state.items.findIndex((r) => r._id === action.payload.data._id);
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      .addCase(fetchRaceResults.fulfilled, (state, action) => {
        state.results = action.payload.data;
      });
  },
});

export const { clearCurrent } = racesSlice.actions;
export default racesSlice.reducer;
