
import { makeAutoObservable } from "mobx";
import { setDate, setTime } from "../utils/dateTime.js";
import { generateSetID, 
         resetSetIDCounter,
         generateWorkoutID,
         generateWorkoutSummary
        } from "../utils/workoutUtil.js"
import { searchExercises, getExerciseByID } from "../API/exerciseSource.js";
import { resolvePromise } from "../utils/resolvePromise.js";
import { getEnglishName } from "../utils/exploreUtils.js";

export class TrainingModel {
    currentWorkout = null;
    searchParams = {};
    searchPromiseState = {};

    constructor() {
        makeAutoObservable(this);
        this.currentWorkout = this.createEmptyWorkout();
    }

    setWorkout(workout){
        if(!workout) return;
        this.currentWorkout = workout;
    }

    doSearch(params) {
        let promise = searchExercises(params);
        return resolvePromise(promise, this.searchPromiseState);
    }

    setSearchString(string) {
        this.searchParams.name__search = string;
    }

    setSearchCategory(category) {
        this.searchParams.category = category;
    }

    setSearchEquipment(equipment) {
        this.searchParams.equipment = equipment;
    }

    createEmptyWorkout() {
        const workout = {
            id: generateWorkoutID(),
            dateStarted: setDate(),
            dateCompleted: null,
            timeStarted: setTime(),
            timeCompleted: null,
            name: null,
            exercises: [],
            isCompleted: false,

            summary: { totalExercises: 0, 
                       totalSets: 0,
                       totalReps: 0,
                       totalWeight: 0,
                       heaviestSet: 0
            }
        };

        this.currentWorkout = workout;
        return workout;
    }

    updateWorkoutSummary(){
        this.currentWorkout.summary = generateWorkoutSummary(this.currentWorkout);
    }

    createExerciseInWorkout(exercise) {
        return {
            exerciseId: exercise.id,
            exerciseName: getEnglishName(exercise),
            category: exercise.category.name,
            sets: [],
        };
    }

    addExercise(exercise) {
        const newExercise = this.createExerciseInWorkout(exercise);
        this.currentWorkout.exercises.push(newExercise);
        this.updateWorkoutSummary();
        console.log("addExercise called");
    }

    removeExercise(exerciseId) {
        this.currentWorkout.exercises =
            this.currentWorkout.exercises.filter(ex => ex.exerciseId !== exerciseId);
        this.updateWorkoutSummary();
    }

    createSet(reps, weight) {
        return {
            setID: generateSetID(),
            reps: reps ?? 0,
            weight: weight ?? 0,
        };
    }

    addSet(exerciseId, reps, weight) {
        const exercise = this.currentWorkout.exercises.find(ex => ex.exerciseId === exerciseId);
        if (exercise) {
            exercise.sets.push(this.createSet(reps, weight));
        }
        this.updateWorkoutSummary();
    }

    changeReps(exerciseId, setID, reps) {
        const exercise = this.currentWorkout.exercises.find(ex => ex.exerciseId === exerciseId);
        if (!exercise) return;

        const set = exercise.sets.find(s => s.setID === setID);
        if (!set) return;

        set.reps = reps;

        this.updateWorkoutSummary();
    }

    changeWeight(exerciseId, setID, weight) {
        const exercise = this.currentWorkout.exercises.find(ex => ex.exerciseId === exerciseId);
        if (!exercise) return;

        const set = exercise.sets.find(s => s.setID === setID);
        if (!set) return;

        set.weight = weight;

        this.updateWorkoutSummary();
    }

    removeSet(exerciseId, setID) {
        const exercise = this.currentWorkout.exercises.find(ex => ex.exerciseId === exerciseId);
        if (!exercise) return;

        exercise.sets = exercise.sets.filter(s => s.setID !== setID);
        this.updateWorkoutSummary();
    }

    completeWorkout() {
        if (this.currentWorkout && !this.currentWorkout.isCompleted) {
            this.currentWorkout.isCompleted = true;
            this.currentWorkout.dateCompleted = setDate();
            this.currentWorkout.timeCompleted = setTime();
            this.currentWorkout.name = generateWorkoutName(this.currentWorkout);
            resetSetIDCounter();
            this.updateWorkoutSummary();
        }
    }

    resetWorkout() {
        resetSetIDCounter();
        this.createEmptyWorkout();
        this.updateWorkoutSummary();
    }

    setWorkoutName(name) {
        if (!this.currentWorkout) return;
        this.currentWorkout.name = name || null;
    }
}
