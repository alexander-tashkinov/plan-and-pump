export function HistoryView(props) {
  const userId = props.userId;
  const workouts = Array.isArray(props.workouts) ? props.workouts : [];
  const isLoading = props.isLoading;
  const error = props.error;
  const onRefresh = props.onRefresh;
  const onSelect = props.onSelect;

  function handleRefresh() {
    onRefresh && onRefresh();
  }

  function handleSelect(workout) {
    onSelect && onSelect(workout);
  }

  if (!userId) {
    return <div className="px-6 py-8 text-white">Please log in to see your plans.</div>;
  }

  return (
    <div className="px-6 py-10 text-white">
      {onRefresh ? (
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
      ) : null}

      {error ? <div className="text-red-500 mb-4">Error: {error}</div> : null}
      {!isLoading && !error && workouts.length === 0 ? <div>No workouts found.</div> : null}

      <div className="flex justify-center mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {workouts.map((workout) => (
            <button
              key={workout.id}
              type="button"
              onClick={() => handleSelect(workout)}
              className="
                w-40 h-40 
                rounded-2xl 
                bg-neutral-700 
                text-white 
                flex items-center justify-center 
                text-lg font-semibold 
                px-4 text-center
                shadow-md
                hover:bg-neutral-600 transition
              "
            >
              {workout.name || "Unnamed Workout"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
