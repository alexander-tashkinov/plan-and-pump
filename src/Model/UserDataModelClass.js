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
  updateDoc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from "../firebase/firebase";


export class UserDataModel{
    userWorkouts = [];
    userProfile = {};
    loading = false;
    error = null;
    isLoggedIn = false;
    authReady = false;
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
        this.authReady = true;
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

    getFavoriteWorkouts(){
      return this.userWorkouts.filter(w => w.isFavorite);
    }

    // ----------------------------
    // Cross-device state (Firestore)
    // ----------------------------

    async saveExploreUiState(searchParams, userId = this.currentUserId){
      if(!userId) return { success: false, error: "Missing userId" };
      try{
        const ref = doc(db, 'users', String(userId), 'appState', 'ui');
        await setDoc(
          ref,
          {
            searchParams: searchParams ?? {},
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
        return { success: true };
      } catch(error){
        console.error("Error saving UI state", error);
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      }
    }

    async saveDraftWorkout(currentWorkout, userId = this.currentUserId){
      if(!userId) return { success: false, error: "Missing userId" };
      try{
        const ref = doc(db, 'users', String(userId), 'appState', 'draftWorkout');
        await setDoc(
          ref,
          {
            currentWorkout: currentWorkout ?? null,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
        return { success: true };
      } catch(error){
        console.error("Error saving draft workout", error);
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      }
    }

    subscribeExploreUiState(userId, onChange, onError){
      if(!userId) return () => {};
      const ref = doc(db, 'users', String(userId), 'appState', 'ui');
      return onSnapshot(
        ref,
        (snap) => {
          const data = snap.data();
          onChange && onChange(data?.searchParams ?? null);
        },
        (error) => {
          this.setErrorMessage(error.message);
          onError && onError(error);
        }
      );
    }

    subscribeDraftWorkout(userId, onChange, onError){
      if(!userId) return () => {};
      const ref = doc(db, 'users', String(userId), 'appState', 'draftWorkout');
      return onSnapshot(
        ref,
        (snap) => {
          const data = snap.data();
          onChange && onChange(data?.currentWorkout ?? null);
        },
        (error) => {
          this.setErrorMessage(error.message);
          onError && onError(error);
        }
      );
    }

    saveWorkoutToFirebase = async (userId, workout) => {
      try {
        if (!userId) throw new Error('Cannot save workout without userId');
        if (!workout?.id) throw new Error('Workout is missing an id');

        const userIdStr = String(userId);
        const workoutIdStr = String(workout.id);
        const now = new Date().toISOString();
        const payload = {
          ...workout,
          isFavorite: workout.isFavorite ?? false,
          createdAt: workout.createdAt || now,
          updatedAt: now,
        };

        const workoutRef = doc(db, 'users', userIdStr, 'workouts', workoutIdStr);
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
          const data = docSnap.data();
          workouts.push({
            id: docSnap.id,
            isFavorite: data?.isFavorite ?? false,
            ...data,
          });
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
    
    /**
     * Toggle or set favorite flag for a workout and persist to Firestore.
     */
    async setWorkoutFavorite(workoutId, isFavorite){
      if(!this.currentUserId || !workoutId){
        return { success: false, error: "Missing userId or workoutId" };
      }

      const workout = this.getWorkout(workoutId);
      if (workout) {
        workout.isFavorite = isFavorite;
      }

      try{
        const workoutRef = doc(
          db,
          'users',
          String(this.currentUserId),
          'workouts',
          String(workoutId)
        );
        await updateDoc(workoutRef, {
          isFavorite,
          updatedAt: new Date().toISOString(),
        });
        return { success: true };
      } catch(error){
        console.error("Error updating favorite", error);
        this.setErrorMessage(error.message);
        return { success: false, error: error.message };
      }
    }
    
}
