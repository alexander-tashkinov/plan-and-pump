import { observer } from "mobx-react-lite";
import EditWorkoutView from "../views/editWorkoutView";
import SummaryView from "../views/summaryView";

const EditWorkoutPresenter = observer(function EditWorkoutRender({ model }) {
  const trainingModel = model.training;
  const firebase = model.firebase;
  const workout = trainingModel.currentWorkout;
  const userId = firebase.currentUserId;

  const rawExercises = Array.isArray(workout?.exercises) ? workout.exercises : [];
  const exercises = [];

  for (let i = 0; i < rawExercises.length; i++) {
    const exercise = rawExercises[i];
    const sets = Array.isArray(exercise.sets) ? exercise.sets : [];
    const exerciseId = exercise.exerciseId || exercise.id || i;
    const name = exercise.exerciseName || exercise.name || "Exercise " + (i + 1);
    const category = exercise.category || "Exercise";
    const setsCount = sets.length;
    const repsTotal = typeof exercise.reps === "number" ? exercise.reps : Number(sets[0]?.reps) || 0;
    const weightMax = typeof exercise.weight === "number" ? exercise.weight : Number(sets[0]?.weight) || 0;

    exercises.push({
      ...exercise,
      exerciseId,
      name,
      category,
      sets,
      setsCount,
      repsTotal,
      weightMax,
    });
  }

  const totals = { totalExercises: 0, totalSets: 0, totalReps: 0, totalWeight: 0 };
  for (let i = 0; i < exercises.length; i++) {
    const exercise = exercises[i];
    totals.totalExercises += 1;
    totals.totalSets += exercise.setsCount || 0;
    totals.totalReps += exercise.repsTotal || 0;

    const sets = Array.isArray(exercise.sets) ? exercise.sets : [];
    if (sets.length > 0) {
      for (let j = 0; j < sets.length; j++) {
        const weight = Number(sets[j].weight) || 0;
        totals.totalWeight += weight;
      }
    } else {
      totals.totalWeight += Number(exercise.weight) || 0;
    }
  }

  function onAddSetACB(exerciseId) {
    trainingModel.addSet(exerciseId, 0, 0);
  }

  function onSetCountACB(exerciseId, targetCount) {
    const wanted = Math.max(0, Math.floor(Number(targetCount) || 0));
    const exercise = rawExercises.find(
      (exerciseItem) => (exerciseItem.exerciseId || exerciseItem.id) === exerciseId
    );
    const current = Array.isArray(exercise?.sets) ? exercise.sets.length : 0;
    if (wanted > current) {
      for (let i = current; i < wanted; i++) {
        trainingModel.addSet(exerciseId, 0, 0);
      }
    } else if (wanted < current) {
      const sets = Array.isArray(exercise?.sets) ? exercise.sets : [];
      for (let i = current - 1; i >= wanted; i--) {
        const set = sets[i];
        const setId = set?.setID ?? set?.id ?? i;
        trainingModel.removeSet(exerciseId, setId);
      }
    }
  }

  function onRemoveSetACB(exerciseId, setID) {
    trainingModel.removeSet(exerciseId, setID);
  }

  function onChangeRepsACB(exerciseId, setID, reps) {
    trainingModel.changeReps(exerciseId, setID, reps);
  }

  function onChangeWeightACB(exerciseId, setID, weight) {
    trainingModel.changeWeight(exerciseId, setID, weight);
  }

  function onChangeExerciseRepsACB(exerciseId, reps) {
    const exercise = rawExercises.find(
      (exerciseItem) => (exerciseItem.exerciseId || exerciseItem.id) === exerciseId
    );
    if (!exercise) return;
    exercise.reps = reps;
    trainingModel.updateWorkoutSummary && trainingModel.updateWorkoutSummary();
  }

  function onChangeExerciseWeightACB(exerciseId, weight) {
    const exercise = rawExercises.find(
      (exerciseItem) => (exerciseItem.exerciseId || exerciseItem.id) === exerciseId
    );
    if (!exercise) return;
    exercise.weight = weight;
    trainingModel.updateWorkoutSummary && trainingModel.updateWorkoutSummary();
  }

  function onRemoveExerciseACB(exerciseId) {
    trainingModel.removeExercise(exerciseId);
  }

  function onRenameWorkoutACB(name) {
    trainingModel.setWorkoutName && trainingModel.setWorkoutName(name);
  }

  function onCompleteWorkoutACB() {
    if (!userId) {
      firebase.setErrorMessage && firebase.setErrorMessage("You must be logged in to save workouts.");
      return;
    }
    trainingModel.completeWorkout();
    firebase.saveWorkoutToFirebase(userId, workout);
  }

  function onResetWorkoutACB() {
    trainingModel.resetWorkout && trainingModel.resetWorkout();
  }

  return (
    <div className="max-w-6xl mx-auto text-white grid lg:grid-cols-[1.6fr_1fr] gap-6">
      <EditWorkoutView
        workout={workout}
        exercises={exercises}
        onAddSet={onAddSetACB}
        onSetCount={onSetCountACB}
        onRemoveSet={onRemoveSetACB}
        onChangeReps={onChangeRepsACB}
        onChangeWeight={onChangeWeightACB}
        onChangeExerciseReps={onChangeExerciseRepsACB}
        onChangeExerciseWeight={onChangeExerciseWeightACB}
        onRemoveExercise={onRemoveExerciseACB}
        onRenameWorkout={onRenameWorkoutACB}
        loadingWorkout={trainingModel.loadingWorkout}
        error={trainingModel.error}
      />
      <SummaryView
        workout={workout}
        totals={totals}
        onCompleteWorkout={onCompleteWorkoutACB}
        onResetWorkout={onResetWorkoutACB}
        loadingWorkout={trainingModel.loadingWorkout}
        error={trainingModel.error}
      />
    </div>
  );
});

export default EditWorkoutPresenter;
