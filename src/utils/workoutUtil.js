//id.js

/**
 * @author marcwes
* Generates a name for the workout based on the exercises
* eg. "Tuesday: Legs and core" or "Thursday: Shoulder and arms"
*/
export function generateWorkoutName(workout){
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
};

/**
 * Generates a default workout name based on the day of the week
 * eg. "Monday Workout", "Friday Workout"
 * @returns string
 */
export function generateDefaultWorkoutName() {
    const day = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return `${day} Workout`;
}

/**
* @author marcwes
* Generates a unique workout ID.
* TODO: implement, needs to be unique across all workouts, for now timestamp.
* @returns integer
*/
export function generateWorkoutID(){
    const timestamp = Date.now();
    return timestamp;
};


let setCounter = 0;

export function generateSetID(){
    setCounter += 1;
    return setCounter;
};

export function resetSetIDCounter(){
    setCounter = 0;
}

// Used when restoring a persisted workout so new sets keep unique ids.
export function setSetIDCounter(nextValue){
    const value = Number(nextValue);
    if(Number.isFinite(value) && value >= 0){
        setCounter = value;
    }
}

/**
 * Creates a summary for a given workout
 * @param {*} workout 
 * @returns a summary {totalExercises, totalSets, totalReps, totalWeight, heaviestSet}
 */
export function generateWorkoutSummary(workout){
    if(!workout) return null;

    const totalExercises = workout.exercises.length;
    let totalSets = 0;
    let totalReps = 0;
    let totalWeight = 0;
    let heaviestSet = 0;

    function sumSetAttributeCB(set){
        totalReps += set.reps;
        totalWeight += set.reps * set.weight;

        if(set.weight > heaviestSet){
            heaviestSet = set.weight;
        }
    }

    function sumExerciseCB(exercise){
        totalSets += exercise.sets.length;
        exercise.sets.forEach(sumSetAttributeCB);
    }

    workout.exercises.forEach(sumExerciseCB);

    return {
        totalExercises,
        totalSets,
        totalReps,
        totalWeight,
        heaviestSet
    }
}
