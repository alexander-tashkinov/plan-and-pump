export default function EditWorkoutView2(props) {
    const workout = props.workout;
    const exercises = Array.isArray(props.exercises) ? props.exercises : [];
    const error = props.error;
    const loadingWorkout = props.loadingWorkout;

    if (!workout) return <div className="px-6 py-8 text-white">No workout selected.</div>;

    //Vertical list of sets for an exercise
  function setRowCB(set, setIndex, exerciseId) {
    function onChangeRepsACB(evt) {
      props.onChangeReps(exerciseId, set.setID, Number(evt.target.value));
    }

    function onChangeWeightACB(evt) {
      props.onChangeWeight(exerciseId, set.setID, Number(evt.target.value));
    }

    function onRemoveSetACB() {
      props.onRemoveSet(exerciseId, set.setID);
    }

    return (
      <div
        key={set.setID}
        className="grid grid-cols-[40px_1fr_1fr_auto] gap-3 items-center text-sm mb-2"
      >
        <div className="text-neutral-400">{setIndex + 1}.</div>

        <input
          type="number"
          value={set.reps}
          min="0"
          className="bg-neutral-800 border border-neutral-700 rounded px-2 py-1 text-white"
          onChange={onChangeRepsACB}
        />

        <input
          type="number"
          value={set.weight}
          min="0"
          className="bg-neutral-800 border border-neutral-700 rounded px-2 py-1 text-white"
          onChange={onChangeWeightACB}
        />

        {props.getSetCount(exerciseId) > 1 && (
          <button
            onClick={onRemoveSetACB}
            className="text-xs px-2 py-1 rounded bg-red-700 hover:bg-red-600"
          >
            Remove
          </button>
        )}
      </div>
    );
  }

  //Vertical list of exercises with sets
  function exerciseRowCB(exercise, exerciseIndex) {
    const { exerciseId, exerciseName, sets = [] } = exercise;

    function onAddSetACB() {
      props.onAddSet(exerciseId);
    }

    function onRemoveExerciseACB() {
      props.onRemoveExercise(exerciseId);
    }

    return (
      <div
        key={exerciseIndex}
        className="mb-6 rounded-lg border border-neutral-800 bg-neutral-900 p-4"
      >
        {/* Exercise name + Remove button */}
        <div className="flex justify-between items-center mb-3">
          <div className="font-semibold text-lg">
            {exerciseName || "Unnamed exercise"}
          </div>

          <button
            onClick={onRemoveExerciseACB}
            className="text-xs px-3 py-1 rounded bg-red-800 hover:bg-red-700"
          >
            Remove exercise
          </button>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-[40px_1fr_1fr_auto] gap-3 text-xs text-neutral-400 mb-2">
          <div />
          <div>Reps</div>
          <div>Kg</div>
          <div />
        </div>

        {/* List of sets */}
        <div className="space-y-1">
          {sets.map((set, index) => setRowCB(set, index, exerciseId))}
        </div>

        {/* Add Set button */}
        <button
          onClick={onAddSetACB}
          className="mt-3 px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-sm"
        >
          + Add Set
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 py-10 text-white">
      {/* Workout name */}
      <div className="text-2xl font-bold mb-6">{workout.name || "Unnamed Workout"}</div>

      {/* Exercises */}
      {exercises.map(exerciseRowCB)}
    </div>
  );
}
