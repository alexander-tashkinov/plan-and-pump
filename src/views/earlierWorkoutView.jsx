export default function EarlierWorkoutView(props) {
    const workout = props.workout;
    const onGoBack = props.onGoBack;
    const isDeleting = props.isDeleting;
    const isTrainingAgain = props.isTrainingAgain;

    function setRowCB(set, setIndex) {
        return (
      <div
        key={set.setID || setIndex}
        className="grid grid-cols-3 gap-4 text-sm"
      >
        <div>Set {setIndex + 1}</div>
        <div>Reps: {set.reps}</div>
        <div>Weight: {set.weight} kg</div>
      </div>
    );
    }

    // Rendera varje övning i träningen med sets under.
    function exerciseRowCB(exercise, exerciseIndex) {
        return (
      <div key={exerciseIndex} className="border-b border-neutral-700 pb-4">
        <div className="text-lg font-semibold mb-2">
          {exercise.exerciseName || "Unnamed exercise"}
        </div>

        <div className="space-y-1">
          {Array.isArray(exercise.sets) && exercise.sets.length > 0
            ? exercise.sets.map(setRowCB)
            : <div className="text-neutral-400">No sets recorded</div>}
        </div>
      </div>);
    }

    function onDeleteClickACB(){
        props.onDelete(workout);
    };

    function onTrainAgainClickACB(){
        props.onTrainAgain(workout);    
    };


    if (!workout) return null;

     const { name, exercises = [] } = workout;

    return (
        <div className="text-white space-y-6">
        <h2 className="text-2xl font-bold">{name || "Unnamed Workout"}</h2>
        
        <div className="space-y-6">
            {exercises.map(exerciseRowCB)}
        </div>

        <div className="flex justify-between mt-8">
            <button
                onClick={onTrainAgainClickACB}
                disabled={isTrainingAgain}
                className="px-4 py-2 rounded-2xl bg-amber-400 text-black font-semibold"
            >Train Again
            </button>

            <button onClick={onDeleteClickACB}
                    disabled={isDeleting}
                    className="px-4 py-2 rounded-2xl bg-red-600 text-white font-semibold disabled:opacity-60"
            >
                {isDeleting ? "Deleting..." : "Delete Workout from History"}
            </button>

            <button
                onClick={onGoBack}
                className="px-4 py-2 rounded-2xl bg-neutral-700 text-white font-semibold"
            >Go Back
            </button>
        </div>
        </div>
    );
}
export { EarlierWorkoutView };