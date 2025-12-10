//PlansView.jsx
//Minimal view that renders user plans without styling

export function PlansView({ userId, workouts = [], isLoading, error, onRefresh }) {
  if (!userId) {
    return <div>Please log in to see your plans.</div>;
  }

  return (
    <div>
      <div>
        <span>My Plans</span>
        <button onClick={onRefresh} disabled={isLoading}>
          {isLoading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error ? <div>Error: {error}</div> : null}
      {!isLoading && !error && (!workouts || workouts.length === 0) ? (
        <div>No workouts found.</div>
      ) : null}

      <div>
        {workouts &&
          workouts.map((w) => (
            <div key={w.id}>
              <div>{w.name || "Unnamed"}</div>
              <div>{w.date || w.createdAt || ""}</div>
              <div>ID: {w.id}</div>
              <div>Exercises: {Array.isArray(w.exercises) ? w.exercises.length : 0}</div>
              {Array.isArray(w.exercises) && w.exercises.length ? (
                <ul>
                  {w.exercises.map((ex, idx) => (
                    <li key={ex.exerciseId || ex.exerciseName || ex.name || idx}>
                      <div>Name: {ex.name || ex.exerciseName || `Exercise ${idx + 1}`}</div>
                      <div>Id: {ex.id || ex.exerciseId || ""}</div>
                      <div>Muscle Group: {ex.muscleGroup || ""}</div>
                      <div>Equipment: {ex.equipment || ""}</div>
                      <div>Sets: {ex.sets ?? ""}</div>
                      <div>Reps: {ex.reps ?? ""}</div>
                      <div>Weight: {ex.weight ?? ""}</div>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
      </div>
    </div>
  );
}
