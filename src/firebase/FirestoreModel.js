//När alla funktioner i modellen fungerar kan denna fil raderas. 
//Dessa funktioner är nu metoder i UserDataModelClass.js


import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';

import { db } from './firebase.js';
import { setDate, setTime } from '../utils/dateTime.js';
import { generateWorkoutName } from '../utils/idsAndNaming.js';

// Workouts collection operations
export const saveWorkoutToFirebase = async (userId, workout) => {
  try {
    if (!userId) throw new Error('Cannot save workout without userId');
    if (!workout?.id) throw new Error('Workout is missing an id');
    const now = new Date().toISOString();
    const payload = {
      ...workout,
      createdAt: workout.createdAt || now,
      updatedAt: now,
    };
    const workoutRef = doc(db, 'users', userId, 'workouts', workout.id);
    await setDoc(workoutRef, payload, { merge: true });
    return { success: true, data: payload };
  } catch (error) {
    console.error('Error saving workout:', error);
    return { success: false, error: error.message };
  }
};

export const getUserWorkouts = async (userId) => {
  try {
    if (!userId) throw new Error('Cannot fetch workouts without userId');
    const workoutsRef = collection(db, 'users', userId, 'workouts');
    const q = query(workoutsRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    const workouts = [];
    querySnapshot.forEach((docSnap) => {
      workouts.push({ id: docSnap.id, ...docSnap.data() });
    });

    return { success: true, data: workouts };
  } catch (error) {
    console.error('Error fetching workouts:', error);
    return { success: false, error: error.message };
  }
};

export const getWorkoutById = async (userId, workoutId) => {
  try {
    if (!userId) throw new Error('Cannot fetch workout without userId');
    if (!workoutId) throw new Error('Workout id missing');
    const workoutRef = doc(db, 'users', userId, 'workouts', workoutId);
    const snap = await getDoc(workoutRef);
    if (!snap.exists()) return { success: true, data: null };
    return { success: true, data: { id: snap.id, ...snap.data() } };
  } catch (error) {
    console.error('Error fetching workout by id:', error);
    return { success: false, error: error.message };
  }
};

export const deleteWorkoutFromFirebase = async (userId, workoutId) => {
  try {
    if (!userId) throw new Error('Cannot delete workout without userId');
    if (!workoutId) throw new Error('Workout id missing');
    const workoutRef = doc(db, 'users', userId, 'workouts', workoutId);
    await deleteDoc(workoutRef);
    return { success: true };
  } catch (error) {
    console.error('Error deleting workout:', error);
    return { success: false, error: error.message };
  }
};

// Domain-aware helpers
export const completeWorkoutForUser = async (userId, workout) => {
  if (!userId) throw new Error('Cannot complete workout without userId');
  if (!workout?.id) throw new Error('Workout is missing an id');
  const completed = {
    ...workout,
    isCompleted: true,
    dateCompleted: setDate(),
    timeCompleted: setTime(),
    name: workout.name || generateWorkoutName(workout),
    updatedAt: new Date().toISOString(),
  };
  return saveWorkoutToFirebase(userId, completed);
};

export const loadWorkoutForUser = (userId, workoutId) => {
  return getWorkoutById(userId, workoutId);
};

export const removeWorkoutForUser = (userId, workoutId) => {
  return deleteWorkoutFromFirebase(userId, workoutId);
};

// User profile operations
export const saveUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(
      userRef,
      {
        ...profileData,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return { success: true };
  } catch (error) {
    console.error('Error saving user profile:', error);
    return { success: false, error: error.message };
  }
};

export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    }
    return { success: true, data: null };
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return { success: false, error: error.message };
  }
};
