// exercisesSlice.js - Redux state for exercise search
// TrainingModel.doSearch() is the source of truth, this slice holds UI state

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchExercises } from '../../API/exerciseSource.js';

export const fetchExercises = createAsyncThunk(
  'exercises/fetchExercises',
  async (params, { rejectWithValue }) => {
    try {
      const result = await searchExercises(params || {});
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  exercises: [],
  loading: false,
  error: null,
  searchTerm: '',
  filters: {
    muscleGroup: 'All',
    equipment: 'All',
  },
};

const exercisesSlice = createSlice({
  name: 'exercises',
  initialState,
  reducers: {
    setExercises: (state, action) => {
      state.exercises = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilter: (state, action) => {
      const { filterType, value } = action.payload;
      state.filters[filterType] = value;
    },
    clearFilters: (state) => {
      state.filters = { muscleGroup: 'All', equipment: 'All' };
      state.searchTerm = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExercises.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExercises.fulfilled, (state, action) => {
        state.loading = false;
        state.exercises = action.payload;
      })
      .addCase(fetchExercises.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      });
  },
});

export const {
  setExercises,
  setLoading,
  setError,
  setSearchTerm,
  setFilter,
  clearFilters,
} = exercisesSlice.actions;

export default exercisesSlice.reducer;
