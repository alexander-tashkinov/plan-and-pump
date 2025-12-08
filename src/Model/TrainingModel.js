//TrainingModel.js

//11/27/2025 - Quick mockup of the training model //MW
// Planen är att ha ett objekt för själva träningspasset (workout) som innehåller en lista av övningar (exercises).
// Varje övning innehåller en lista av set (sets) med reps och vikt för varje set.
// Övningarna hämtas från wger APIn
// Försökt göra så tydliga funktionskommentarer som möjligt.
//TODO: Felhantering//olika edge cases??
//TODO: doSearch()
//TODO: Hantera promisestate.

import { setDate, setTime } from "../utils/dateTime.js";
import { generateSetID, resetSetIDCounter } from "../utils/idsAndNaming.js";
import { generateWorkoutName, generateWorkoutID } from "../utils/idsAndNaming.js";
import { searchExercises, getExerciseByID } from "../API/exerciseSource.js";
import { resolvePromise } from "../utils/resolvePromise.js";
import { saveWorkoutToFirebase, getUserWorkouts, deleteWorkoutFromFirebase } from "../firebase/FirestoreModel.js";


export const model = {

    currentWorkout: null,
    searchParams: {},
    searchPromiseState: {},
    currentUserId: 1, // Temporary user ID for testing purposes

    /**
     * @author marcwes
     * Performs a search for exercises based on the current search parameters
     * @param {*} params 
     * @returns 
     */
    doSearch(params){
        let promise = searchExercises(params);
        return resolvePromise(promise, this.searchPromiseState);
    },

    /**
     * @author marcwes
     * Sets the search string for filtering exercises
     * @param {*} string A string to search for in exercise names
     */
    setSearchString(string){
        this.searchParams.name__search = string;
    },

    /**
     * @author marcwes
     * Sets the search category for filtering exercises
     * @param {*} category An integer representing the category to filter by
     * eg: setSearchCategory(CATEGORIES.ARMS);
     */
    setSearchCategory(category){
        this.searchParams.category = category;
    },

    /**
     * @author marcwes
     * Filters exercises by equipment used - eg: setSearchEquipment(EQUIPMENT.BODYWEIGHT);
     * @param {*} equipment 
     */
    setSearchEquipment(equipment){
        this.searchParams.equipment = equipment;
    },

    
    /**
     * @author marcwes
     * Creates a new empty workout and sets it as the current workout
     * @returns
     */
    createEmptyWorkout(){

        const workout = {
            id: generateWorkoutID(),
            dateStarted: setDate(),
            dateCompleted: null,
            timeStarted: setTime(),
            timeCompleted: null,
            name: null,
            exercises: [],
            isCompleted: false
        }
        this.currentWorkout = workout;
        return workout;
    },

     /**
     * @author marcwes
     * Creates a exercise object for the current workout
     * @param {*} exercise an exercise object from the API
     * @returns An exercise object for the workout containing id, name and empty sets array
     */
    createExerciseInWorkout(exercise){
        return {
            exerciseId: exercise.id,
            exerciseName: exercise.name,
            category: exercise.category.name,
            sets: [],
        };
    },

    /**
     * @author marcwes
     * Add an exercise {id, name, sets: []} to the current workout
     * @param {} exercise An exercise object from the API
     */
    addExercise(exercise) {
        const newExerciseInWorkout = this.createExerciseInWorkout(exercise); 
        this.currentWorkout.exercises = [...this.currentWorkout.exercises, newExerciseInWorkout];
    },


    /**
     * @author marcwes
     * Remove an exercise from the current workout
     * @param {} exerciseId 
     */
    removeExercise(exerciseId) {
        function exerciseFilterCB(exercise){
            return exercise.exerciseId !== exerciseId;
        }
        this.currentWorkout.exercises = this.currentWorkout.exercises.filter(exerciseFilterCB);
    },

    /**
     * @author marcwes
     * Creates a set object with reps and weight set to 0 if not provided
     * @param {*} reps 
     * @param {*} weight 
     * @returns A set object with setID(1,2,3,...,n), reps and weight
     */
    createSet(reps, weight){
        return {
            setID: generateSetID(),
            reps: reps ?? 0,
            weight: weight ?? 0,
        };
    },

    /**
     * @author marcwes
     * Adds a set of a desired number of repetitions and weight to an exercise in the workout
     * @param {*} reps 
     * @param {*} weight 
     */
    addSet(exerciseId, reps, weight){
        const newSet = this.createSet(reps, weight);

        function findExerciseCB(exercise){
            return exercise.exerciseId === exerciseId;
        }
        
        const exercise = this.currentWorkout.exercises.find(findExerciseCB);
        if (exercise) {
            exercise.sets = [...exercise.sets, newSet];
        };
    },

    /**
     * @author marcwes
     * Changes the number of repetitions for a set in an exercise in the workout
     * @param {*} exerciseId The ID of the exercise to change the set for
     * @param {*} setID The ID of the set to change
     * @param {*} reps The new number of repetitions
     */
    changeReps(exerciseId, setID, reps){
        function findExerciseCB(exercise){
            return exercise.exerciseId === exerciseId;
        }
        const exercise = this.currentWorkout.exercises.find(findExerciseCB);
        if (!exercise) return;
        function findSetCB(set){
            return set.setID === setID;
        }
        const set = exercise.sets.find(findSetCB);
        if (!set) return;
        set.reps = reps;
    },

    /**
     * @author marcwes
     * Changes the weight for a set in an exercise in the workout
     * @param {*} exerciseId The ID of the exercise to change the set for
     * @param {*} setID The ID of the set to change
     * @param {*} weight The new weight
     */
    changeWeight(exerciseId, setID, weight){
        function findExerciseCB(exercise){
            return exercise.exerciseId === exerciseId;
        }
        const exercise = this.currentWorkout.exercises.find(findExerciseCB);
        if (!exercise) return;
        function findSetCB(set){
            return set.setID === setID;
        }
        const set = exercise.sets.find(findSetCB);
        if (!set) return;
        set.weight = weight;
    },

    /**
     * @author marcwes
     * Removes a set from an exercise in the workout
     * @param {*} exerciseId 
     * @param {*} setID 
     */
    removeSet(exerciseId, setID){
        function findExerciseCB(exercise){
            return exercise.exerciseId === exerciseId;
        }
        const exercise = this.currentWorkout.exercises.find(findExerciseCB);
        if (!exercise) return;

        function filterSetCB(set){
            return set.setID !== setID;
        }
        exercise.sets = exercise.sets.filter(filterSetCB);
    },


//________________________ WORKOUT STORAGE METHODS ________________________

//DESSA SKA FLYTTAS TILL FIRESTOREMODEL.js


    /**
     * @author marcwes
     * Marks the current workout as completed
     * sets the completion date and time and generates a name for the workout
     * Resets the set counter to 0.
     */
    completeWorkout(){
        if(this.currentWorkout && !this.currentWorkout.isCompleted){
            this.currentWorkout.isCompleted = true;
            this.currentWorkout.dateCompleted = setDate();
            this.currentWorkout.timeCompleted = setTime();
            this.currentWorkout.name = generateWorkoutName(this.currentWorkout);
            resetSetIDCounter();
        }

        saveWorkoutToFirebase(this.currentUserId, this.currentWorkout);
    },

    /**
     * @author marcwes
     * Loads a workout from storage by its ID, sets it as the current workout
     * @param {} workoutID ID of the workout to load
     */
    loadWorkout(workoutID){
        const workouts = getUserWorkouts(this.currentUserId);

        function findWorkoutCB(workout){
            return workout.id === workoutID;
        }
        this.currentWorkout = workouts.find(findWorkoutCB);
    },

    /**
     * @author marcwes
     * Removes a workout from storage by its ID for the current user
     * @param {*} workoutID 
     */
    removeWorkout(workoutID){
        deleteWorkoutFromFirebase(this.currentUserId, workoutID);
    },

//________________________________side effect för hämta användarens alla träningspass ________________________

    currentUser: null,  
    // currentUserId: null,  
    userWorkouts: [],
    userWorkoutsLoading: false,
    userWorkoutsError: null,

 /**
     * Sets the currently logged in user and stores their uid for Firestore calls.
     * @param {*} user Firebase user object (already formatted) or null
     */
    setCurrentUser(user){
        this.currentUser = user;
        this.currentUserId = user?.uid || null;
    },

    /**
     * Fetches workouts for the current (or provided) user and stores them.
     * Clears local state when no user is logged in.
     * @param {*} userId optional override uid
     */
    async fetchWorkoutsForCurrentUser(userId = this.currentUserId){
        if(!userId){
            this.userWorkouts = [];
            this.userWorkoutsError = null;
            this.userWorkoutsLoading = false;
            return;
        }

        this.userWorkoutsLoading = true;
        this.userWorkoutsError = null;

        try{
            const result = await getUserWorkouts(userId);
            if(result?.success){
                this.userWorkouts = result.data || [];
            } else {
                this.userWorkouts = [];
                this.userWorkoutsError = result?.error || "Failed to load workouts";
            }
        } catch(error){
            this.userWorkouts = [];
            this.userWorkoutsError = error?.message || String(error);
        } finally {
            this.userWorkoutsLoading = false;
        }
    },
 
};