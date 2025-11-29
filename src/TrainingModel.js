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

import { MUSCLE_GROUPS } from "./constants/muscleConstants.js";
import { CATEGORIES } from "./constants/categoryConstants.js";
import { EQUIPMENT } from "./constants/equipmentConstant.js";
import { searchExercises, getExerciseByID } from "./exerciseSource.js";
import { resolvePromise } from "./resolvePromise.js";

export const model = {

    currentWorkout: null,
    searchParams: {},

    /**
     * 
     * @param {*} params 
     * @returns 
     */
    doSearch(params){
        let promise = searchExercises(params);
        return resolvePromise(promise); //TODO: implement resolvePromise
    },

    /**
     * Sets the search string for filtering exercises
     * @param {*} string A string to search for in exercise names
     */
    setSearchString(string){
        this.searchParams.name__search = string;
    },

    /**
     * Sets the search category for filtering exercises
     * @param {*} category An integer representing the category to filter by
     * eg: setSearchCategory(CATEGORIES.ARMS);
     */
    setSearchCategory(category){
        this.searchParams.category = category;
    },

    /**
     * Filters exercises by equipment used - eg: setSearchEquipment(EQUIPMENT.BODYWEIGHT);
     * @param {*} equipment 
     */
    setSearchEquipment(equipment){
        this.searchParams.equipment = equipment;
    },

    
    /**
     * Creates a new empty workout and sets it as the current workout
     * @returns
     */
    createEmptyWorkout(){
        /**
        * Generates a name based on the exercises
        * eg. "Tuesday: Legs and core" or "Thursday: Shoulder and arms"
        */
        function generateWorkoutName(){
            return "Workout Name"; //placeholder
        }
        
        const workout = {
            id: this.generateWorkoutID(),
            date: this.setDate(),
            name: generateWorkoutName(),
            exercises: [],
            isCompleted: false
        }
        this.currentWorkout = workout;
        return workout;
    },


    /**
     * Generates the days date
     */
    setDate(){
        return "2025-11-27"; //placeholder
    },


    /**
     * Generates a ID for a workout that is unique (Need to check firebase for existing IDs???)
     */
    generateWorkoutID(){
        return 1; //placeholder
    },

     /**
     * Creates a exercise object for the current workout
     * @param {*} exercise an exercise object from the API
     * @returns 
     */
    createExerciseInWorkout(exercise){
        return {
            exerciseId: exercise.id,
            exerciseName: exercise.name,
            sets: [],
        };
    },

    /**
     * Add an exercise to the current workout
     * @param {} exercise An exercise object from the API
     */
    addExercise(exercise) {
        const newExerciseInWorkout = this.createExerciseInWorkout(exercise); 
        this.currentWorkout.exercises = [...this.currentWorkout.exercises, newExerciseInWorkout];
    },


    /**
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
     * Creates a set object with reps and weight set to 0 if not provided
     * @param {*} reps 
     * @param {*} weight 
     * @returns 
     */
    createSet(reps, weight){
        return {
            setID: null, //generate a unique set ID, probably same as index for each exercise, might be unnecessary (TODO)
            reps: reps ?? 0,
            weight: weight ?? 0,
        };
    },

    /**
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



};