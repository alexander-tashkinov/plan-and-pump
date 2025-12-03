import { configureStore } from '@reduxjs/toolkit';
import exercisesReducer from './slices/exerciseSlice.js';
import workoutReducer from './slices/workoutSlice.js';
import userReducer from './slices/userSlice.js';

export const store = configureStore({
  reducer: {
    exercises: exercisesReducer,
    workout: workoutReducer,
    user: userReducer,
  },
});

export default store;
