export function PlansView(props) {
  const {
    userId,
    workouts = [],
    isLoading,
    error,
    onRefresh,
    onSelect,
  } = props;

  const items = Array.isArray(workouts) ? workouts : [];

  function userSelectPlanACB(plan) {
    const func = onSelect;
    func && func(plan);
  }

  function userRefreshClickACB() {
    const func = onRefresh;
    func && func();
  }

  if (!userId) {
    return (
      <div className="px-6 py-8 text-white">
        Please log in to see your plans.
      </div>
    );
  }

  return (
    <div className="px-6 py-10 text-white">
      {/* Optional refresh button, only if onRefresh is provided */}
      {onRefresh ? (
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={userRefreshClickACB}
            className="px-4 py-2 rounded bg-neutral-800 text-sm font-semibold hover:bg-neutral-700 disabled:opacity-60"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Refresh"}
          </button>
        </div>
      ) : null}

      {/* Error / empty state */}
      {error ? <div className="text-red-500 mb-4">Error: {error}</div> : null}
      {!isLoading && !error && items.length === 0 ? (
        <div>No workouts found.</div>
      ) : null}

      {/* Plans grid */}
      <div className="flex justify-center mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => userSelectPlanACB(w)}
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
              {w.name || "Unnamed Workout"}
            </button>
          ))}

          {/* New plan card (presentational only; behavior can be added via a new callback later) */}
          <div
            className="
              w-40 h-40 
              rounded-2xl 
              bg-yellow-400 
              text-black 
              flex flex-col items-center justify-center 
              text-lg font-semibold 
              px-4 text-center
              shadow-md
            "
          >
            <div>New plan</div>
            <div className="text-4xl leading-none mt-1">+</div>
          </div>
        </div>
      </div>
    </div>
  );
}
