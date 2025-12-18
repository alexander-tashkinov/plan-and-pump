import { observer } from "mobx-react-lite";
import EditWorkoutView from "../views/editWorkoutView";
import SummaryView from "../views/summaryView";

const EditWorkoutPresenter = observer(function EditWorkoutRender({ model }) {
  const trainingModel = model.training;
  const firebase = model.firebase;
  const workout = trainingModel.currentWorkout;
  const userId = firebase.currentUserId;
  const exercises = workout?.exercises;
  const summary = workout?.summary;

  function onAddSetACB(exerciseId) {
    trainingModel.addSet(exerciseId, 0, 0);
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
        onRemoveExercise={onRemoveExerciseACB}
        onRenameWorkout={onRenameWorkoutACB}
        loadingWorkout={trainingModel.loadingWorkout}
        error={trainingModel.error}
      />
      <SummaryView
        summary={summary}
        workout={workout}
        onCompleteWorkout={onCompleteWorkoutACB}
        onResetWorkout={onResetWorkoutACB}
        loadingWorkout={trainingModel.loadingWorkout}
        error={trainingModel.error}
      />
    </div>
  );
});

export default EditWorkoutPresenter;
