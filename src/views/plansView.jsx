//PlansView.jsx
//Cards grid for user workouts with clickable expansion
import { useEffect, useState } from "react";

export function PlansView({ userId, workouts = [], isLoading, error, onRefresh }) {
  const [selected, setSelected] = useState(null);
  const [scaledIn, setScaledIn] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!selected) return;
    setScaledIn(false);
    const t = setTimeout(() => setScaledIn(true), 0);
    return () => clearTimeout(t);
  }, [selected]);

  if (!userId) {
    return <div className="px-6 py-8 text-white">Please log in to see your plans.</div>;
  }

  const items = Array.isArray(workouts) ? workouts : [];

  return (
    <div className="px-6 py-10 text-white">
      {error ? <div className="text-red-500 mb-4">Error: {error}</div> : null}
      {!isLoading && !error && items.length === 0 ? (
        <div>No workouts found.</div>
      ) : null}

      {/* Centered, max-width grid */}
      <div className="flex justify-center mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setSelected(w)}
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

      {selected ? (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center px-4"
          onClick={() => setSelected(null)}
        >
          <style>
            {`@keyframes planScaleIn { from { transform: scale(0.9);} to { transform: scale(1);} }`}
          </style>
          <div
            className="
              w-full max-w-5xl bg-neutral-900 text-white rounded-3xl p-8 
              border border-neutral-800 shadow-2xl
              animate-[planScaleIn_0.2s_ease-out_forwards]
            "
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center text-3xl font-semibold mb-6 flex items-center justify-center gap-2">
              <span>{selected.name || "Unnamed workout"}</span>
            </div>

            <div className="overflow-x-auto pb-4">
              <div className="flex gap-4 min-w-full">
                {Array.isArray(selected.exercises) && selected.exercises.length ? (
                  selected.exercises.map((ex, idx) => (
                    <div
                      key={ex.exerciseId || ex.id || ex.name || idx}
                      className="w-48 min-w-[12rem] rounded-xl bg-neutral-800 shadow-md overflow-hidden flex flex-col"
                    >
                      <div className="h-28 bg-neutral-700 flex items-center justify-center text-lg font-semibold">
                        {ex.name || ex.exerciseName || `Exercise ${idx + 1}`}
                      </div>
                      <div className="p-3 space-y-1 text-sm">
                        <div className="font-semibold text-yellow-400 flex items-center gap-1">
                          {ex.muscleGroup || "Muscle"}
                        </div>
                        <div>Sets: {ex.sets ?? "-"}</div>
                        <div>Reps: {ex.reps ?? "-"}</div>
                        <div>Weight: {ex.weight ?? "-"}{ex.weight ? "kg" : ""}</div>
                        <div>Equipment: {ex.equipment || "-"}</div>
                      </div>
                      {isEditing ? (
                        <div className="mt-auto px-3 pb-3 space-y-2">
                          <button className="w-full bg-white text-black font-semibold rounded py-2 text-sm">
                            Move
                          </button>
                          <button className="w-full bg-yellow-400 text-black font-semibold rounded py-2 text-sm">
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="mt-auto px-3 pb-3">
                          <button className="w-full bg-white text-black font-semibold rounded py-2 text-sm">
                            Details
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-gray-300">No exercises in this plan.</div>
                )}
              </div>
            </div>

            {isEditing ? (
              <div className="mt-6 flex flex-wrap gap-4 justify-center">
                <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:bg-neutral-100">
                  Add more
                </button>
                <button
                  className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold shadow hover:bg-yellow-300"
                  onClick={() => setIsEditing(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="mt-6 flex flex-wrap gap-4 justify-center">
                <button className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold shadow hover:bg-yellow-300">
                  Start
                </button>
                <button
                  className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:bg-neutral-100"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>
                <button
                  className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:bg-neutral-100"
                  onClick={() => setSelected(null)}
                >
                  Go back
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
