import { configureStore } from '@reduxjs/toolkit';
import workoutReducer from './workoutSlice.js';

export const store = configureStore({
  reducer: {
    workout: workoutReducer,
  },
});
