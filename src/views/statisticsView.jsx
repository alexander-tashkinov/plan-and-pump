
// Visar statistik för användarens träningshistorik just nu. 

export default function StatisticsView(props) {
    const isLoading = props.isLoading;
    const error = props.error;
    const userId = props.userId;
    const onGoToHistory = props.onGoToHistory;

    const historySummary = props.historySummary || {};
    const totalWorkouts = historySummary.totalWorkouts || 0;
    const heaviestSet = historySummary.heaviestSet || { weight: 0, reps: 0, exerciseName: ""};
    const yearly = historySummary.yearly || {};
    const sortedYears = Object.entries(yearly).sort(([a], [b]) => b - a);

    if (!userId) {
    return (
      <div className="px-6 py-8 text-white">
        Please log in to see your profile.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="px-6 py-10 text-white">Loading...</div>
    );
  }

  if (error) {
    return (
      <div className="px-6 py-10 text-white">Error: {error}</div>
    );
  }

  function yearBoxCB([year, yearData]) {
    const months = Object.entries(yearData.monthly);

    return (
      <div key={year} className="mb-8">
        <div className="text-xl font-bold mb-3">{year}</div>

        {months.map(monthRowCB)}
      </div>
    );
  }

    function monthRowCB([month, stats]) {
    return (
      <div
        key={month}
        className="mb-3 rounded-lg border border-neutral-800 bg-neutral-900 p-4"
      >
        <div className="font-semibold mb-2">{month}</div>

        <div className="grid grid-cols-4 text-xs text-neutral-400 mb-1">
          <div>Workouts</div>
          <div>Sets</div>
          <div>Reps</div>
          <div>Volume</div>
        </div>

        <div className="grid grid-cols-4 text-sm">
          <div>{stats.totalWorkouts}</div>
          <div>{stats.totalSets}</div>
          <div>{stats.totalReps}</div>
          <div>{stats.totalWeight} kg</div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-10 text-white">
      <div className="flex justify-between items-center mb-6">
        <div className="text-2xl font-bold">Statistics</div>

        <button
          onClick={onGoToHistory}
          className="px-4 py-2 rounded bg-neutral-800 text-sm font-semibold hover:bg-neutral-700"
        >
          History
        </button>
      </div>

      <div className="mb-6 rounded-lg border border-neutral-800 bg-neutral-900 p-4">
        <div className="font-semibold mb-2">Total summary</div>

        <div className="grid grid-cols-2 text-sm">
          <div>Total workouts</div>
          <div>{totalWorkouts}</div>
        </div>
      </div>

      <div className="mb-8 rounded-lg border border-neutral-800 bg-neutral-900 p-4">
        <div className="font-semibold mb-2">Personal best</div>

        {heaviestSet?.weight > 0 ? (
          <div className="text-sm">
            <div className="mb-1">
              <span className="text-neutral-400">Exercise:</span>{" "}
              {heaviestSet.exerciseName}
            </div>
            <div>
              <span className="text-neutral-400">Set:</span>{" "}
              {heaviestSet.weight} kg * {heaviestSet.reps}
            </div>
          </div>
        ) : (
          <div className="text-sm text-neutral-400">
            No lifts recorded yet.
          </div>
        )}
      </div>

      {sortedYears.length === 0 ? (
        <div>No history available.</div>
      ) : (
        sortedYears.map(yearBoxCB)
      )}
    </div>
  );



}