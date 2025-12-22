import { observer } from "mobx-react-lite";
import { HistoryViewDetailed } from "../views/historyViewDetailed";
import { EarlierWorkoutView } from "../views/earlierWorkoutView";
import { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfilePresenter2 = observer(function ProfilePresenter2({ model }) {
    const firebase = model.firebase;
    const trainingModel = model.training;
    const userId = firebase.currentUserId;
    const workouts = firebase.userWorkouts;
    const isLoading = firebase.loading;
    const error = firebase.error;
    const navigate = useNavigate();
    
    
    const [isTrainingAgain, setIsTrainingAgain] = useState(false);
    const [selectedWorkout, setSelectedWorkout] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    function loadUserWorkouts() {
        if (!userId) return;
        firebase.getUserWorkouts(userId);
    }

    /**
     * Laddar användarens workouts när userId ändras
     */
    useEffect(loadUserWorkouts, [firebase, userId]);

    function refreshWorkoutsACB() {
        if (!userId) return;
        firebase.getUserWorkouts(userId);
    }

    /**
     * raderar en workout från firebase och uppdaterar listan
     * @param {*} workout 
     * @returns 
     */
    async function deleteWorkoutFromFirebaseACB(workout) {
        if (!userId || !workout) return;
        setIsDeleting(true);
        const workoutId = workout.id;
        try {
            const result = await firebase.deleteWorkoutFromFirebase(userId, workoutId);
            if (result?.success) {
                await firebase.getUserWorkouts(userId);
                setSelectedWorkout(null);
            }
        } finally {
            setIsDeleting(false);
        }
    }

    function goBackACB() {
        setSelectedWorkout(null);
    }

    function trainAgainACB(workout) {
        if (!workout) return;

        setIsTrainingAgain(true);
       
        trainingModel.trainAgain(workout);
        navigate("/edit");
    }

    return (
    <div className="relative">
      <HistoryViewDetailed
        userId={userId}
        workouts={workouts}
        isLoading={isLoading}
        error={error}
        onRefresh={refreshWorkoutsACB}
        onSelect={setSelectedWorkout}
      />

      {selectedWorkout && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={goBackACB}
        >
            <div
              className="bg-neutral-900 rounded-lg shadow-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
            <EarlierWorkoutView
              workout={selectedWorkout}
              onGoBack={goBackACB}
              onTrainAgain={trainAgainACB}
              onDelete={deleteWorkoutFromFirebaseACB}
              isDeleting={isDeleting}
              isTrainingAgain={isTrainingAgain}
            />
          </div>
        </div>
      )}
    </div>
  );


});
export default ProfilePresenter2;
