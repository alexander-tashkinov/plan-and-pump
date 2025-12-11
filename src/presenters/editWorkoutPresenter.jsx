//editWorkoutPresenter.jsx

//Påbörjad presenter för en vy där man kan se de övningar man lagt till från
// exploreView

// Vyn borde nog vara en lista av de tillagda övningarna enligt:
// "Namn på övning" ------------------ "X" (ta bort knapp)
//  "1."          "0kg"           "0 reps"
//  "2."          "0kg"           "0 reps"
// "Namn på övning 2" .... osv

// "Finish Workout" --> knapp som sparar passet
// Extra: "Save workout to plan" men då behöver vi skapa funktionalitet för detta i modellen
// dvs. olika workoutplans som innehåller olika pass för en användare.

//En summaryView kan läggas till under som summerar träningspasset
// "Exercises: 4"    "Set: 20"   "Reps: 183"
// "Volume: 1576 kg"
//

// Har lagt till den i router som "/edit"

import { observer } from "mobx-react-lite";
import { EditWorkoutView } from "../views/editWorkoutView";
import { SummaryView } from "../views/summaryView";

export const EditWorkoutPresenter = observer(function EditWorkoutRender({model}){
    const trainingModel = model.training;
    const firebase = model.firebase;

    const workout = trainingModel.currentWorkout;
    const userId = firebase.currentUserId;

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

    function onCompleteWorkoutACB() {
        trainingModel.completeWorkout();
        firebase.saveWorkoutToFirebase(userId, workout);
    }


    return (
            <div>
                <EditWorkoutView 
                workout = {workout}
                onAddSet = {onAddSetACB}
                onRemoveSet={onRemoveSetACB}
                onChangeReps={onChangeRepsACB}
                onChangeWeight={onChangeWeightACB}
                onRemoveExercise={onRemoveExerciseACB}
                onCompleteWorkout={onCompleteWorkoutACB}
                />
                <SummaryView summary ={workout?.summary}/>
              </div>
              );
})