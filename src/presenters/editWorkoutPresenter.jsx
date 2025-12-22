import { observer } from "mobx-react-lite";
import { useRef, useState } from "react";
import EditWorkoutView2 from "../views/editWorkoutView2";
import SummaryView from "../views/summaryView";
import TopDropOverlay from "../components/topDropOverlay.jsx";

const EditWorkoutPresenter = observer(function EditWorkoutRender({ model }) {
  const trainingModel = model.training;
  const firebase = model.firebase;
  const workout = trainingModel.currentWorkout;
  const userId = firebase.currentUserId;
  const exercises = workout?.exercises;
  const summary = workout?.summary;
  const overlayTimerRef = useRef(null);
  const [overlayText, setOverlayText] = useState("");
  const [overlayVisible, setOverlayVisible] = useState(false);

  function onAddSetACB(exerciseId) {
    trainingModel.copySet(exerciseId);
  }

  function onRemoveSetACB(exerciseId, setID) {
    trainingModel.removeSet(exerciseId, setID);
  }

  function getSetCountACB(exerciseId) {
    return trainingModel.getSetCount(exerciseId);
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
    const workoutName = workout?.name || "Workout";
    trainingModel.completeWorkout();
    firebase.saveWorkoutToFirebase(userId, workout);
    setOverlayText(`${workoutName} saved!`);
    setOverlayVisible(true);
    if (overlayTimerRef.current) {
      clearTimeout(overlayTimerRef.current);
    }
    overlayTimerRef.current = setTimeout(() => setOverlayVisible(false), 2000);
  }

  function onResetWorkoutACB() {
    trainingModel.resetWorkout && trainingModel.resetWorkout();
  }

  return (
    <>
      <div className="max-w-6xl mx-auto text-white grid lg:grid-cols-[1.6fr_1fr] gap-6">
        <EditWorkoutView2
          workout={workout}
          exercises={exercises}
          onAddSet={onAddSetACB}
          onRemoveSet={onRemoveSetACB}
          getSetCount={getSetCountACB}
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
      <TopDropOverlay show={overlayVisible} text={overlayText} />
    </>
  );
});

export default EditWorkoutPresenter;
