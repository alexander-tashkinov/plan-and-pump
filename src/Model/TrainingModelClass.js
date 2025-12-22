
import { makeAutoObservable } from "mobx";
import { setDate, setTime } from "../utils/dateTime.js";
import { generateSetID, 
         resetSetIDCounter,
         generateWorkoutID,
         generateWorkoutSummary,
         generateWorkoutName,
         setSetIDCounter,
         generateDefaultWorkoutName
        } from "../utils/workoutUtil.js"
import { searchExercises, getExerciseByID } from "../API/exerciseSource.js";
import { resolvePromise } from "../utils/resolvePromise.js";
import { getEnglishName, buildCombinedQuery } from "../utils/exploreUtils.js";

export class TrainingModel {
    currentWorkout = null;
    searchParams = {};
    searchPromiseState = {};

    constructor() {
        makeAutoObservable(this);
        this.currentWorkout = this.createEmptyWorkout();
    }

    runFullSearch(base, filters) {
        const searchText = base ?? this.searchParams?.name__search ?? "";
        const activeFilters = filters ?? this.searchParams?.filters ?? [];
        const combinedQuery = buildCombinedQuery(searchText, activeFilters);

        this.doSearch({
            ...this.searchParams,
            name__search: combinedQuery,
            limit: 20,
        });
    }

    doSearch(params) {
        let promise = searchExercises(params);
        return resolvePromise(promise, this.searchPromiseState);
    }

    setFilters(filters) {
        this.searchParams.filters = filters;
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
            name: generateDefaultWorkoutName(),
            exercises: [],
            isCompleted: false,
            isFavorite: false,

            summary: { totalExercises: 0, 
                       totalSets: 0,
                       totalReps: 0,
                       totalWeight: 0,
                       heaviestSet: { weight: 0, reps: 0, exerciseName: ""}
            }
        };

        this.currentWorkout = workout;
        return workout;
    }

    applyDraftWorkout(workout){
        if (!workout || typeof workout !== "object") {
            this.currentWorkout = this.createEmptyWorkout();
            return;
        }

        this.currentWorkout = workout;
        if (!Array.isArray(this.currentWorkout.exercises)) {
            this.currentWorkout.exercises = [];
        }
        if (typeof this.currentWorkout.isFavorite !== "boolean") {
            this.currentWorkout.isFavorite = false;
        }
        if (!this.currentWorkout.summary) {
            this.updateWorkoutSummary();
        }

        const maxSetId = this.findMaxSetId(this.currentWorkout);
        if (maxSetId > 0) {
            setSetIDCounter(maxSetId);
        }
    }

    findMaxSetId(workout){
        if (!workout || !Array.isArray(workout.exercises)) return 0;
        let max = 0;
        for (let i = 0; i < workout.exercises.length; i++) {
            const exercise = workout.exercises[i];
            const sets = Array.isArray(exercise?.sets) ? exercise.sets : [];
            for (let j = 0; j < sets.length; j++) {
                const id = Number(sets[j]?.setID);
                if (Number.isFinite(id) && id > max) {
                    max = id;
                }
            }
        }
        return max;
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
        const exists = this.currentWorkout.exercises.some(ex => ex.exerciseId === exercise.id);
            if (exists) {
                console.log("Exercise already exists in workout:", exercise.exerciseName);
                return;
            }

        const newExercise = this.createExerciseInWorkout(exercise);
        this.currentWorkout.exercises.push(newExercise);
        this.updateWorkoutSummary();
        this.currentWorkout.name = generateWorkoutName(this.currentWorkout);
        this.addSet(newExercise.exerciseId, 0, 0);
        console.log("addExercise called");
    }

    removeExercise(exerciseId) {
        this.currentWorkout.exercises =
            this.currentWorkout.exercises.filter(ex => ex.exerciseId !== exerciseId);
        this.updateWorkoutSummary();
        this.currentWorkout.name = generateWorkoutName(this.currentWorkout);
    }

    createSet(reps, weight) {
        if(reps < 0){
            throw new Error("Reps cant be less than 0");
        }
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

    getSetCount(exerciseId) {
        const exercise = this.currentWorkout?.exercises?.find(ex => ex.exerciseId === exerciseId);
        if (!exercise || !Array.isArray(exercise.sets)) return 0;
        return exercise.sets.length;
    }

    copySet(exerciseId) {
        const exercise = this.currentWorkout.exercises.find(ex => ex.exerciseId === exerciseId);
        if (!exercise) return;

        const sets = exercise.sets;
        const lastSet = sets[sets.length - 1];
        const newSet = this.createSet(lastSet.reps, lastSet.weight);
        sets.push(newSet);

        this.updateWorkoutSummary();
    }

    changeReps(exerciseId, setID, reps) {
        if(reps < 0){
            throw new Error("Reps cant be less than 0");
        }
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
            this.updateWorkoutSummary();

            resetSetIDCounter();
            this.currentWorkout = this.createEmptyWorkout();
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
    
    trainAgain(oldWorkout){
        console.log("trainAgain called");
        if(!oldWorkout){
            return;
        }
        const newWorkout = {
            ...oldWorkout,
            id: generateWorkoutID(),
            dateStarted: setDate(),
            timeStarted: setTime(),
            dateCompleted: null,
            timeCompleted: null,
            isCompleted: false,
            summary: {...oldWorkout.summary},
            exercises: oldWorkout.exercises.map(ex => ({
            ...ex,
            sets: ex.sets ? ex.sets.map(set => ({ ...set })) : [],
        })),
        };

        this.currentWorkout = newWorkout;
    }
}
