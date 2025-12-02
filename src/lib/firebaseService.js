
import { collection, doc, setDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase.js';

export const saveWorkout = async (workout) => {
  await setDoc(doc(db, 'workouts', workout.id), workout);
};

export const deleteWorkout = async (workoutId) => {
  await deleteDoc(doc(db, 'workouts', workoutId));
};

export const fetchWorkouts = async () => {
  const snapshot = await getDocs(collection(db, 'workouts'));
  return snapshot.docs.map(doc => doc.data());
};
