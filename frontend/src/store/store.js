import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import teamsReducer from './teams/teamsSlice';
import pilotsReducer from './pilots/pilotsSlice';
import scoreConfigsReducer from './scoreConfigs/scoreConfigsSlice';
import racesReducer from './races/racesSlice';
import usersReducer from './users/usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    teams: teamsReducer,
    pilots: pilotsReducer,
    scoreConfigs: scoreConfigsReducer,
    races: racesReducer,
    users: usersReducer,
  },
});
