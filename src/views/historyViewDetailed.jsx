export function HistoryViewDetailed(props) {
  const {
    userId,
    workouts = [],
    isLoading,
    error,
    onRefresh,
    onSelect,
  } = props;

  function handleRefresh() {
    onRefresh && onRefresh();
  }

  function handleSelect(workout) {
    onSelect && onSelect(workout);
  }

  function formatDate(dateStr) {
  if (!dateStr) return "Unknown date";
  return new Date(dateStr).toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

  function workoutRowCB(workout) {
    const {
      id,
      name,
      dateStarted,
      exercises = [],
      summary = {},
    } = workout;

    const exerciseNames = exercises.slice(0, 4).map((ex) => ex.exerciseName || "Unnamed");

    return (
      <div
        key={id}
        onClick={() => handleSelect(workout)}
        className="mb-4 rounded-lg border border-neutral-800 bg-neutral-900 p-4 hover:bg-neutral-800 cursor-pointer"
      >
        {/* Datum */}
        <div className="text-sm text-neutral-400 mb-1">
          {formatDate(dateStarted)}
        </div>

        {/* Namn */}
        <div className="font-bold text-lg mb-2">
          {name || "Unnamed workout"}
        </div>

        {/* Övningar */}
        <div className="text-sm text-neutral-300 mb-3">
          {exerciseNames.join(", ")}
          {exercises.length >= 3 ? "…" : ""}
        </div>

        {/* Rubriker */}
        <div className="grid grid-cols-4 text-xs text-neutral-400 mb-1">
          <div>Heaviest set</div>
          <div>Sets</div>
          <div>Reps</div>
          <div>Volume</div>
        </div>

        {/* Värden */}
        <div className="grid grid-cols-4 text-sm">
          <div>{summary?.heaviestSet?.weight ?? 0} kg</div>
          <div>{summary?.totalSets ?? 0}</div>
          <div>{summary?.totalReps ?? 0}</div>
          <div>{summary?.totalWeight ?? 0} kg</div>
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="px-6 py-8 text-white">
        Please log in to see your plans.
      </div>
    );
  }

  const sortedWorkouts = [...workouts].sort((a, b) => {
    return new Date(b.dateStarted || 0) - new Date(a.dateStarted || 0);
  });

  return (
    <div className="px-6 py-10 text-white">
      {onRefresh && (
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={handleRefresh}
            className="px-4 py-2 rounded bg-neutral-800 text-sm font-semibold hover:bg-neutral-700 disabled:opacity-60"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Refresh"}
          </button>
        </div>
      )}

      {error && <div className="text-red-500 mb-4">Error: {error}</div>}

      {!isLoading && !error && sortedWorkouts.length === 0 && (
        <div>No workouts found.</div>
      )}

      {sortedWorkouts.map(workoutRowCB)}
    </div>
  );
}
