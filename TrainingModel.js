//TrainingModel.js

//11/27/2025 - Quick mockup of the training model //MW
// Planen är att ha ett objekt för själva träningspasset (workout) som innehåller en lista av övningar (exercises).
// Varje övning innehåller en lista av set (sets) med reps och vikt för varje set.
// Övningarna hämtas från wger APIn
// Försökt göra så tydliga funktionskommentarer som möjligt.

export const model = {

    currentWorkout: null,
    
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

        function findExerciseCB(ex){
            return ex.exerciseId === exerciseId;
        }
        
        const exercise = this.currentWorkout.exercises.find(findExerciseCB);
        if (exercise) {
            exercise.sets = [...exercise.sets, newSet];
        };
    },

    
    changeReps(exerciseId, setID, reps){
    },

    changeWeight(exerciseId, setID, weight){
    },

    /**
     * Removes a set from an exercise in the workout
     * @param {*} exerciseId 
     * @param {*} setID 
     * @returns 
     */
    removeSet(exerciseId, setID){
    },



};