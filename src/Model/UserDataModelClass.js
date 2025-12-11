//Flyttar in funktionerna i FirestoreModel.js hit för att göra 
// dem observable + kunna lägga till dem i Appmodel
// Alex har skrivit metoderna
import { makeAutoObservable } from "mobx"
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
import { db } from "../firebase/firebase";


export class UserDataModel{
    userWorkouts = [];
    favoriteWorkoutIds = [];
    userProfile = {};
    loading = false;
    error = null;
    isLoggedIn = false;
    currentUser = null;
    currentUserId = null;
    placeholderUsername = "Guest"; //PLACEHOLDER

    constructor(){
        makeAutoObservable(this);
    }

    setErrorMessage(message){
        this.error = message;
    }

    /**
     * Keep auth state in sync with Firebase listener.
     * Sets user, uid, and triggers loading/clearing workouts.
     */
    setCurrentUser(user){
        this.currentUser = user;
        this.currentUserId = user?.uid || null;
        this.isLoggedIn = !!user;
        this.placeholderUsername = user?.displayName || user?.email || "Guest";

        if (this.currentUserId) {
            this.getUserWorkouts(this.currentUserId);
        } else {
            this.userWorkouts = [];
            this.userProfile = {};
            this.error = null;
            this.loading = false;
        }
    };

    getWorkout(workoutId){
      return this.userWorkouts.find(workout => workout.id === workoutId);
    };

    getFavoriteWorkoutsAsObjects(){
      return this.favoriteWorkoutIds.map(id => this.getWorkout(id));
    }

    saveWorkoutAsFavorite(workoutId){
      if(!workoutId){
        return;
      }
      this.favoriteWorkoutIds.push(workoutId);
    };

    removeWorkoutFromFavorites(workoutId){
      this.favoriteWorkoutIds = this.favoriteWorkoutIds.filter(id => id !== workoutId);
    };

    saveWorkoutToFirebase = async (userId, workout) => {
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

    /**
     * Fetches workouts for an user based on ID, stores them in attribute userWorkouts
     * @param {*} userId 
     * @returns 
     */
  getUserWorkouts = async (userId) => {
        this.loading = true;
      try {
        if (!userId) throw new Error('Cannot fetch workouts without userId');
        const workoutsRef = collection(db, 'users', userId, 'workouts');
        let querySnapshot;

        try {
          const byDate = query(workoutsRef, orderBy('date', 'desc'));
          querySnapshot = await getDocs(byDate);
        } catch (_err) {
          try {
            const byCreated = query(workoutsRef, orderBy('createdAt', 'desc'));
            querySnapshot = await getDocs(byCreated);
          } catch (__err) {
            querySnapshot = await getDocs(workoutsRef);
          }
        }
    
        const workouts = [];
        querySnapshot.forEach((docSnap) => {
          workouts.push({ id: docSnap.id, ...docSnap.data() });
        });
    
        this.userWorkouts = workouts;
        this.loading = false;

        return{success: true, data: workouts};

      } catch (error) {
        console.error('Error fetching workouts:', error);
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      } finally {
        this.loading = false;
      }
    };

    /**
     * Deletes a workout from the users firebase doc
     * @param {*} userId 
     * @param {*} workoutId 
     * @returns 
     */
    deleteWorkoutFromFirebase = async (userId, workoutId) => {
      try {
        if (!userId) throw new Error('Cannot delete workout without userId');
        if (!workoutId) throw new Error('Workout id missing');
        const workoutRef = doc(db, 'users', userId, 'workouts', workoutId);
        await deleteDoc(workoutRef);
        return { success: true };
      } catch (error) {
        console.error('Error deleting workout:', error);
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      }
    };

    saveUserProfile = async (userId, profileData) => {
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
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      }
    };

    getUserProfile = async (userId) => {
      try {
        const userRef = doc(db, 'users', userId);
        const docSnap = await getDoc(userRef);
    
        if (docSnap.exists()) {
          const data = docSnap.data();
          this.userProfile = data;
          return {success: true, data};
        }
        return { success: true, data: null };
      } catch (error) {
        console.error('Error fetching user profile:', error);
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      }
    };
    
}
