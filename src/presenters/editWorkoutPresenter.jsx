//editWorkoutPresenter.jsx

import { observer } from "mobx-react-lite";

export const EditWorkoutPresenter = observer(function EditWorkoutRender({model}){
    const trainingModel = model.training;
    let workout = trainingModel.currentWorkout;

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

    function onRemoveExercise(exerciseId) {
        trainingModel.removeExercise(exerciseId);
    }

    function onCompleteWorkoutACB() {
        trainingModel.completeWorkout();
    }




    return /* ( <EditWorkoutView
                workout = {workout}
                onAddSet = {onAddSetACB}
                onRemoveSet={onRemoveSetACB}
                onChangeReps={onChangeRepsACB}
                onChangeWeight={onChangeWeightACB}
                onRemoveExercise={onRemoveExerciseACB}
                onCompleteWorkout={onCompleteWorkoutACB}
                />); */
})