import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  deleteDoc,
  query,
  orderBy 
} from 'firebase/firestore';

import { firebaseConfig } from "/src/firebaseConfig.js";
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
window.db = db;

// make doc and setDoc available at the Console for testing
window.doc = doc;       
window.setDoc = setDoc;

// Workouts collection operations

export const saveWorkoutToFirebase = async (userId, workout) => {
  try {
    const workoutRef = doc(db, 'users', userId, 'workouts', workout.id);
    await setDoc(workoutRef, {
      ...workout,
      updatedAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error saving workout:', error);
    return { success: false, error: error.message };
  }
};


// Fetch all workouts for a user
export const getUserWorkouts = async (userId) => {
  try {
    const workoutsRef = collection(db, 'users', userId, 'workouts');
    const q = query(workoutsRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const workouts = [];
    querySnapshot.forEach((doc) => {
      workouts.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: workouts };
  } catch (error) {
    console.error('Error fetching workouts:', error);
    return { success: false, error: error.message };
  }
};


// Delete a workout by ID for a user
export const deleteWorkoutFromFirebase = async (userId, workoutId) => {
  try {
    const workoutRef = doc(db, 'users', userId, 'workouts', workoutId);
    await deleteDoc(workoutRef);
    return { success: true };
  } catch (error) {
    console.error('Error deleting workout:', error);
    return { success: false, error: error.message };
  }
};

// User profile operations 
export const saveUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      ...profileData,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    return { success: true };
  } catch (error) {
    console.error('Error saving user profile:', error);
    return { success: false, error: error.message };
  }
};


// 
export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);
    
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    } else {
      return { success: true, data: null };
    }
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return { success: false, error: error.message };
  }
};