import { configureStore } from '@reduxjs/toolkit';
//import exercisesReducer from './slices/exerciseSlice';
//import workoutReducer from './slices/workoutSlice';
//import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
   // exercises: exercisesReducer,
   // workout: workoutReducer,
   // user: userReducer,
  },
});

export default store;
