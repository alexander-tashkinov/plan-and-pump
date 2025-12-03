import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { saveWorkoutToFirebase, getUserWorkouts, deleteWorkoutFromFirebase } from '../../firebase/FirestoreModel.js';
import { generateWorkoutID, generateWorkoutName, generateSetID, resetSetIDCounter } from '../../utils/idsAndNaming.js';
import { setDate, setTime } from '../../utils/dateTime.js';

const createEmptyWorkout = () => ({
  id: null,
  name: null,
  dateStarted: null,
  timeStarted: null,
  dateCompleted: null,
  timeCompleted: null,
  exercises: [],
  isCompleted: false,
  createdAt: null,
  updatedAt: null,
});

export const saveCurrentWorkout = createAsyncThunk(
  'workout/saveCurrentWorkout',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const userId = state.user.user?.uid;
      const workout = state.workout.currentWorkout;
      if (!userId) return rejectWithValue('User not authenticated');
      if (!workout.id) return rejectWithValue('Workout is missing an id');

      const payload = {
        ...workout,
        name: workout.name || generateWorkoutName(workout),
        createdAt: workout.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const result = await saveWorkoutToFirebase(userId, payload);
      if (!result.success) return rejectWithValue(result.error);
      return result.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchSavedWorkouts = createAsyncThunk(
  'workout/fetchSavedWorkouts',
  async (_, { getState, rejectWithValue }) => {
    try {
      const userId = getState().user.user?.uid;
      if (!userId) return rejectWithValue('User not authenticated');
      const result = await getUserWorkouts(userId);
      if (!result.success) return rejectWithValue(result.error);
      return result.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteSavedWorkout = createAsyncThunk(
  'workout/deleteSavedWorkout',
  async (workoutId, { getState, rejectWithValue }) => {
    try {
      const userId = getState().user.user?.uid;
      if (!userId) return rejectWithValue('User not authenticated');
      const result = await deleteWorkoutFromFirebase(userId, workoutId);
      if (!result.success) return rejectWithValue(result.error);
      return workoutId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  currentWorkout: createEmptyWorkout(),
  savedWorkouts: [],
  isEditing: false,
  saveStatus: 'idle',
  fetchStatus: 'idle',
  deleteStatus: 'idle',
  error: null,
};

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    startNewWorkout: (state) => {
      state.currentWorkout = {
        ...createEmptyWorkout(),
        id: generateWorkoutID(),
        dateStarted: setDate(),
        timeStarted: setTime(),
        createdAt: new Date().toISOString(),
      };
      state.isEditing = true;
      resetSetIDCounter();
    },
    syncCurrentWorkout: (state, action) => {
      state.currentWorkout = action.payload;
    },
    syncSavedWorkouts: (state, action) => {
      state.savedWorkouts = action.payload;
    },
    setIsEditing: (state, action) => {
      state.isEditing = action.payload;
    },
    addExerciseToWorkout: (state, action) => {
      const { exerciseId, exerciseName, category } = action.payload;
      if (!exerciseId || !exerciseName) return;
      const newExercise = { exerciseId, exerciseName, category, sets: [] };
      state.currentWorkout.exercises = [...(state.currentWorkout.exercises || []), newExercise];
    },
    removeExerciseFromWorkout: (state, action) => {
      const exerciseId = action.payload;
      state.currentWorkout.exercises = state.currentWorkout.exercises.filter(
        (exercise) => exercise.exerciseId !== exerciseId
      );
    },
    addSetToExercise: (state, action) => {
      const { exerciseId, reps = 0, weight = 0 } = action.payload;
      const exercise = state.currentWorkout.exercises.find((ex) => ex.exerciseId === exerciseId);
      if (!exercise) return;
      exercise.sets = [...exercise.sets, { setID: generateSetID(), reps, weight }];
    },
    updateSetOnExercise: (state, action) => {
      const { exerciseId, setID, reps, weight } = action.payload;
      const exercise = state.currentWorkout.exercises.find((ex) => ex.exerciseId === exerciseId);
      if (!exercise) return;
      const targetSet = exercise.sets.find((s) => s.setID === setID);
      if (!targetSet) return;
      if (typeof reps === 'number') targetSet.reps = reps;
      if (typeof weight === 'number') targetSet.weight = weight;
    },
    removeSetFromExercise: (state, action) => {
      const { exerciseId, setID } = action.payload;
      const exercise = state.currentWorkout.exercises.find((ex) => ex.exerciseId === exerciseId);
      if (!exercise) return;
      exercise.sets = exercise.sets.filter((s) => s.setID !== setID);
    },
    completeCurrentWorkout: (state) => {
      const workout = state.currentWorkout;
      workout.isCompleted = true;
      workout.dateCompleted = setDate();
      workout.timeCompleted = setTime();
      workout.name = workout.name || generateWorkoutName(workout);
      workout.updatedAt = new Date().toISOString();
    },
    resetCurrentWorkout: (state) => {
      state.currentWorkout = createEmptyWorkout();
      state.isEditing = false;
      resetSetIDCounter();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveCurrentWorkout.pending, (state) => {
        state.saveStatus = 'pending';
        state.error = null;
      })
      .addCase(saveCurrentWorkout.fulfilled, (state, action) => {
        state.saveStatus = 'succeeded';
        state.error = null;
        state.currentWorkout = { ...state.currentWorkout, ...action.payload };
        const index = state.savedWorkouts.findIndex((w) => w.id === action.payload.id);
        if (index >= 0) {
          state.savedWorkouts[index] = action.payload;
        } else {
          state.savedWorkouts = [action.payload, ...state.savedWorkouts];
        }
      })
      .addCase(saveCurrentWorkout.rejected, (state, action) => {
        state.saveStatus = 'failed';
        state.error = action.payload || action.error?.message;
      })
      .addCase(fetchSavedWorkouts.pending, (state) => {
        state.fetchStatus = 'pending';
        state.error = null;
      })
      .addCase(fetchSavedWorkouts.fulfilled, (state, action) => {
        state.fetchStatus = 'succeeded';
        state.savedWorkouts = action.payload;
      })
      .addCase(fetchSavedWorkouts.rejected, (state, action) => {
        state.fetchStatus = 'failed';
        state.error = action.payload || action.error?.message;
      })
      .addCase(deleteSavedWorkout.pending, (state) => {
        state.deleteStatus = 'pending';
        state.error = null;
      })
      .addCase(deleteSavedWorkout.fulfilled, (state, action) => {
        state.deleteStatus = 'succeeded';
        state.savedWorkouts = state.savedWorkouts.filter((w) => w.id !== action.payload);
      })
      .addCase(deleteSavedWorkout.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.payload || action.error?.message;
      });
  },
});

export const {
  startNewWorkout,
  syncCurrentWorkout,
  syncSavedWorkouts,
  setIsEditing,
  addExerciseToWorkout,
  removeExerciseFromWorkout,
  addSetToExercise,
  updateSetOnExercise,
  removeSetFromExercise,
  completeCurrentWorkout,
  resetCurrentWorkout,
} = workoutSlice.actions;

export default workoutSlice.reducer;
