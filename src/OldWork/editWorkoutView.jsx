import { useState } from "react";

// Övning som lagts till inget ändrat: (tomt set läggs till automatiskt i modellen nu)
// Övningens namn
// 1.       0 reps    0 kg    "Remove" knapp
// "+ Add Set" knapp

//Efter "Add Set" knapp tryckt:
// Övningens namn
// 1.       0 reps    0 kg    "Remove" knapp
// 2.       0 reps    0 kg    "Remove" knapp
// "+ Add Set" knapp

//Ändring av reps/weight på set: anropa de ACB:er som skickas in via props.
// Om någon ny metod som ändrar state behövs måste de läggas till i modellen som en action.

export default function EditWorkoutView(props) {
  const workout = props.workout;
  const exercises = Array.isArray(props.exercises) ? props.exercises : [];
  const loadingWorkout = props.loadingWorkout;
  const error = props.error;
  const onRenameWorkout = props.onRenameWorkout; 
  const [editing, setEditing] = useState(null);

  function startEdit(field, exerciseId) {
    setEditing({ field, exerciseId });
  }
  function stopEdit() {
    setEditing(null);
  }
  function isEditing(field, exerciseId) {
    return editing && editing.field === field && editing.exerciseId === exerciseId;
  }
  function onKey(e, done) {
    if (e.key === "Enter") {
      e.preventDefault();
      done();
    }
    if (e.key === "Escape") stopEdit();
  }

  if (loadingWorkout) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!workout) return <div>No workout.</div>;

  return (
    <div className="text-white space-y-4">
      <div className="bg-neutral-700 px-6 py-3 rounded-2xl border border-neutral-600 text-center">
        {isEditing("name", null) ? (
          <input
            autoFocus
            type="text"
            defaultValue={workout.name || ""}
            className="bg-transparent border-b border-amber-300 focus:outline-none px-1"
            onBlur={(e) => {
              onRenameWorkout && onRenameWorkout(e.target.value || null);
              stopEdit();
            }}
            onKeyDown={(e) =>
              onKey(e, () => {
                onRenameWorkout && onRenameWorkout(e.target.value || null);
                stopEdit();
              })
            }
          />
        ) : (
          <span
            className="text-xl font-semibold uppercase cursor-pointer"
            onDoubleClick={() => startEdit("name", null)}
          >
            {workout.name || "Your workout"}
          </span>
        )}
      </div>

      <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-4">
        {exercises.length === 0 && (
          <div className="text-gray-300 text-sm text-center">No exercises saved in this workout yet.</div>
        )}
        {exercises.map(function (exercise, idx) {
          const sets = Array.isArray(exercise.sets) ? exercise.sets : [];
          const exerciseId = exercise.exerciseId || exercise.id;
          const setsCount = exercise.setsCount || sets.length;
          const repsTotal = exercise.repsTotal || 0;
          const weightMax = exercise.weightMax || 0;

          return (
            <div key={exerciseId || idx} className="bg-neutral-700 border border-neutral-600 rounded-2xl p-3 mb-3">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="text-lg font-semibold">{exercise.exerciseName || exercise.name || exercise.name}</div>
                  <div className="text-xs text-gray-300">{exercise.category || "Exercise"}</div>
                </div>
                <button
                  className="text-xs bg-red-600 px-3 py-1 rounded"
                  onClick={() => props.onRemoveExercise && props.onRemoveExercise(exerciseId)}
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-sm mt-3">
                <div>
                  <div className="text-gray-300 text-xs uppercase">Sets</div>
                  {isEditing("sets", exerciseId) ? (
                    <input
                      autoFocus
                      type="number"
                      defaultValue={setsCount}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-white"
                      onBlur={(e) => {
                        props.onSetCount && props.onSetCount(exerciseId, e.target.value);
                        stopEdit();
                      }}
                      onKeyDown={(e) =>
                        onKey(e, () => {
                          props.onSetCount && props.onSetCount(exerciseId, e.target.value);
                          stopEdit();
                        })
                      }
                    />
                  ) : (
                    <div className="font-semibold cursor-pointer underline decoration-dotted" onDoubleClick={() => startEdit("sets", exerciseId)}>
                      {setsCount || 0}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-gray-300 text-xs uppercase">Reps</div>
                  {isEditing("reps", exerciseId) ? (
                    <input
                      autoFocus
                      type="number"
                      defaultValue={repsTotal || 0}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-white"
                      onBlur={(e) => {
                        const value = Number(e.target.value) || 0;
                        if (sets.length === 0) {
                          props.onChangeExerciseReps && props.onChangeExerciseReps(exerciseId, value);
                        } else {
                          sets.forEach((set, i) => {
                            const setId = set?.setID ?? set?.id ?? i;
                            props.onChangeReps && props.onChangeReps(exerciseId, setId, value);
                          });
                        }
                        stopEdit();
                      }}
                      onKeyDown={(e) =>
                        onKey(e, () => {
                          const value = Number(e.target.value) || 0;
                          if (sets.length === 0) {
                            props.onChangeExerciseReps && props.onChangeExerciseReps(exerciseId, value);
                          } else {
                            sets.forEach((set, i) => {
                              const setId = set?.setID ?? set?.id ?? i;
                              props.onChangeReps && props.onChangeReps(exerciseId, setId, value);
                            });
                          }
                          stopEdit();
                        })
                      }
                    />
                  ) : (
                    <div className="font-semibold cursor-pointer underline decoration-dotted" onDoubleClick={() => startEdit("reps", exerciseId)}>
                      {repsTotal || 0}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-gray-300 text-xs uppercase">Weight</div>
                  {isEditing("weight", exerciseId) ? (
                    <input
                      autoFocus
                      type="number"
                      defaultValue={weightMax || 0}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-white"
                      onBlur={(e) => {
                        const value = Number(e.target.value) || 0;
                        if (sets.length === 0) {
                          props.onChangeExerciseWeight && props.onChangeExerciseWeight(exerciseId, value);
                        } else {
                          sets.forEach((set, i) => {
                            const setId = set?.setID ?? set?.id ?? i;
                            props.onChangeWeight && props.onChangeWeight(exerciseId, setId, value);
                          });
                        }
                        stopEdit();
                      }}
                      onKeyDown={(e) =>
                        onKey(e, () => {
                          const value = Number(e.target.value) || 0;
                          if (sets.length === 0) {
                            props.onChangeExerciseWeight && props.onChangeExerciseWeight(exerciseId, value);
                          } else {
                            sets.forEach((set, i) => {
                              const setId = set?.setID ?? set?.id ?? i;
                              props.onChangeWeight && props.onChangeWeight(exerciseId, setId, value);
                            });
                          }
                          stopEdit();
                        })
                      }
                    />
                  ) : (
                    <div className="font-semibold cursor-pointer underline decoration-dotted" onDoubleClick={() => startEdit("weight", exerciseId)}>
                      {weightMax ? `${weightMax} kg` : "-"}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
