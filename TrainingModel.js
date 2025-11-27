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
     * Generates the days date
     */
    setDate(){

    },


    /**
     * Generates a ID for a workout that is unique (Need to check firebase for existing IDs???)
     */
    generateWorkoutID(){

    },

    /**
     * Add an exercise to the current workout
     * @param {} exercise 
     */
    addExercise(exercise) {
        const exerciseInWorkout = this.createExerciseInWorkout(exercise);
        this.currentWorkout.exercises = [...this.currentWorkout.exercises, exerciseInWorkout];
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
     * Adds a set of a desired number of repetitions and weight to an exercise in the workout
     * @param {*} reps 
     * @param {*} weight 
     */
    addSet(reps, weight){
        return{
            reps: reps,
            weight: weight
        };
    },


    

};