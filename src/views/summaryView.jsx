export default function SummaryView(props) {
  const totals = props.summary || {};
  const onCompleteWorkout = props.onCompleteWorkout;
  const onResetWorkout = props.onResetWorkout;
  if (!props.workout) return null;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-neutral-700 border border-neutral-600 rounded-2xl p-3 text-center">
          <div className="text-sm text-gray-200">Exercises</div>
          <div className="text-xl font-semibold">{totals.totalExercises || 0}</div>
        </div>
        <div className="bg-neutral-700 border border-neutral-600 rounded-2xl p-3 text-center">
          <div className="text-sm text-gray-200">Sets</div>
          <div className="text-xl font-semibold">{totals.totalSets || 0}</div>
        </div>
        <div className="bg-neutral-700 border border-neutral-600 rounded-2xl p-3 text-center">
          <div className="text-sm text-gray-200">Reps</div>
          <div className="text-xl font-semibold">{totals.totalReps || 0}</div>
        </div>
        <div className="bg-neutral-700 border border-neutral-600 rounded-2xl p-3 text-center">
          <div className="text-sm text-gray-200">Volume</div>
          <div className="text-xl font-semibold">
            {Math.round(totals.totalWeight || 0)} kg
          </div>
        </div>
      </div>
      <button
        className="w-full px-4 py-3 rounded-2xl bg-amber-400 text-black font-semibold cursor-pointer"
        onClick={onCompleteWorkout}
        disabled={!onCompleteWorkout}
      >
        Complete
      </button>
      <button
        className="w-full px-4 py-3 rounded-2xl bg-neutral-700 text-white font-semibold border border-neutral-600 cursor-pointer"
        onClick={onResetWorkout}
        disabled={!onResetWorkout}
      >
        Reset
      </button>
    </div>
  );
}
