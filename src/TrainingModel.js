//TrainingModel.js

//11/27/2025 - Quick mockup of the training model //MW
// Planen är att ha ett objekt för själva träningspasset (workout) som innehåller en lista av övningar (exercises).
// Varje övning innehåller en lista av set (sets) med reps och vikt för varje set.
// Övningarna hämtas från wger APIn
// Försökt göra så tydliga funktionskommentarer som möjligt.
//TODO: FLytta ut upprepade CBs
//TODO: Implementera unika ID funktioner, datum
//TODO: Felhantering//olika edge cases??
//TODO: API grejer -- FIXAT
//TODO: doSearch()
//TODO: Hantera promisestate.

// Om en funktion behövs:

/**
 * Önskad funktionalitet i träningsmodellen:
 * Beskrivning....
 * @param {} param1 Beskrivning...
 * @param {*} param2 Beskrivning...
 * @returns Beskrivning...
 */
// function ÖnskadFunktion(param1, param2){}

import { MUSCLE_GROUPS } from "./constants/muscleConstants.js";
import { CATEGORIES } from "./constants/categoryConstants.js";
import { EQUIPMENT } from "./constants/equipmentConstant.js";
import { searchExercises, getExerciseByID } from "./exerciseSource.js";
import { resolvePromise } from "./resolvePromise.js";

export const model = {

    currentWorkout: null,
    searchParams: {},
    setCounter: 0,

    /**
     * @author marcwes
     * Performs a search for exercises based on the current search parameters
     * @param {*} params 
     * @returns 
     */
    doSearch(params){
        let promise = searchExercises(params);
        return resolvePromise(promise); //TODO: implement resolvePromise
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
            id: this.generateWorkoutID(),
            dateStarted: this.setDate(),
            dateCompleted: null,
            timeStarted: this.setTime(),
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
     * Generates a name for the workout based on the exercises
     * eg. "Tuesday: Legs and core" or "Thursday: Shoulder and arms"
     */
    generateWorkoutName(workout){
        if(!workout || !workout.exercises) return;

        const dateObj = new Date();
        const day = dateObj.toLocaleDateString('en-US', { weekday: 'long' });

        function addCategoryCB(exercise){
            if(exercise.category){
                uniqueCategories.add(exercise.category);
            }
        }

        const uniqueCategories = new Set();
        workout.exercises.forEach(addCategoryCB);

        function categoriesToString(categorySet){
            let categoryArray = Array.from(categorySet);
            if(categoryArray.length === 0) return "Workout";
            if(categoryArray.length === 1) return categoryArray[0];
            if(categoryArray.length === 2) return categoryArray[0] + " and " + categoryArray[1];
            if(categoryArray.length > 2) return categoryArray[0] + ", " + categoryArray[1] + " and " + categoryArray[2];
        }

        const categoryString = categoriesToString(uniqueCategories);
        const workoutName = day + ": " + categoryString;
        return workoutName;
    },

    /**
     * @author marcwes
     * Generates the days date as "YYYY-MM-DD"
     */
    setDate(){
        const datetime = new Date();
        const date = datetime.toISOString().split('T')[0];
        return date;
    },

    /**
     * @author marcwes
     * Generates the current time as "HH:MM"
     * @returns 
     */
    setTime(){
        const datetime = new Date();
        const time = datetime.toTimeString().slice(0,5);
        return time;
    },


    /**
     * @author marcwes
     * Generates a unique workout ID.
     * TODO: implement, needs to be unique across all workouts, maybe use timestamp? or check existing IDs in firebase.
     * @returns integer
     */
    generateWorkoutID(){
        return 1; //placeholder
    },

    /**
     * @author marcwes
     * Numbers set IDs incrementally, starting from 1
     * @returns integer
     */
    generateSetID(){
        this.setCounter += 1;
        return this.setCounter;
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
     * TODO: add unique setID generation
     * Creates a set object with reps and weight set to 0 if not provided
     * @param {*} reps 
     * @param {*} weight 
     * @returns A set object with setID, reps and weight
     */
    createSet(reps, weight){
        return {
            setID: null, //generate a unique set ID, probably same as index for each exercise, might be unnecessary (TODO)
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
     * @returns 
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

//kanske borde finnas i någon firestoremodell??

    /**
     * @author marcwes
     * Marks the current workout as completed
     * sets the completion date and time and generates a name for the workout
     * Resets the set counter to 0.
     * 
     * TODO: Spara till firebase
     */
    completeWorkout(){
        if(this.currentWorkout){
            this.currentWorkout.isCompleted = true;
            this.currentWorkout.dateCompleted = this.setDate();
            this.currentWorkout.timeCompleted = this.setTime();
            this.currentWorkout.name = this.generateWorkoutName();
            this.setCounter = 0;
        }

        //TODO: SPARA TILL FIREBASE
    },

    /**
     * @author marcwes
     * Loads a workout from storage by its ID, sets it as the current workout
     * @param {} workoutID ID of the workout to load
     */
    loadWorkout(workoutID){
        //TODO: Hämta en workout med workoutID från firebase och sätt som currentWorkout
    },

    /**
     * @author marcwes
     * Removes a workout from storage by its ID
     * @param {*} workoutID 
     */
    removeWorkout(workoutID){
        //TODO: Ta bort en workout med workoutID från firebase
    },



};