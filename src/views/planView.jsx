import { useState } from "react";

export default function PlanView({
  plan,
  isEditing,
  expandedId,
  editingField,
  isDeleting,
  isSaving,
  exerciseImages = {},
  detailsById = {},
  detailsLoadingId = null,
  onClose,
  onDelete,
  onRemoveExercise,
  onMoveExercise,
  onUpdateExerciseField,
  onUpdatePlanName,
  onToggleDetails,
  onBeginFieldEdit,
  onEndFieldEdit,
  onStartEdit,
  onDone,
  onStartWorkout,
  onAddMore,
}) {
  if (!plan) return null;

  function handlePlanNameChange(event) {
    onUpdatePlanName && onUpdatePlanName(event.target.value);
  }

  function handleExerciseFieldChange(exerciseIndex, field, rawValue) {
    onUpdateExerciseField && onUpdateExerciseField(exerciseIndex, field, rawValue);
  }

  function handleEditableKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      onEndFieldEdit && onEndFieldEdit();
    }
  }

  function handleRemoveExercise(exerciseIndex) {
    onRemoveExercise && onRemoveExercise(exerciseIndex);
  }

  function handleMoveExercise(exerciseIndex, direction) {
    onMoveExercise && onMoveExercise(exerciseIndex, direction);
  }

  function handleToggleDetailsClick(exercise) {
    onToggleDetails && onToggleDetails(exercise);
  }

  function handleBeginFieldEdit(field) {
    onBeginFieldEdit && onBeginFieldEdit(field);
  }

  function handleDoneClick() {
    onDone && onDone();
  }

  function handleStartClick() {
    onStartWorkout && onStartWorkout(plan);
  }

  function handleAddMoreClick() {
    onAddMore && onAddMore(plan);
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-4" onClick={onClose}>
      <div className="w-full max-w-4xl bg-neutral-900 text-white rounded-3xl p-6 border border-neutral-800 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="text-center text-2xl font-semibold mb-4">
          {isEditing && editingField === "planName" ? (
            <input
              autoFocus
              className="bg-transparent border-b border-white/50 focus:outline-none text-center w-full max-w-xl cursor-text"
              value={plan.name || ""}
              onChange={handlePlanNameChange}
              onBlur={onEndFieldEdit}
              onKeyDown={handleEditableKeyDown}
            />
          ) : (
            <span
              className={isEditing ? "underline cursor-pointer" : ""}
              onDoubleClick={() => isEditing && handleBeginFieldEdit("planName")}
            >
              {plan.name || "Unnamed workout"}
            </span>
          )}
        </div>

        <div className="space-y-3 max-h-[24rem] overflow-y-auto pr-1">
          {Array.isArray(plan.exercises) && plan.exercises.length ? (
            plan.exercises.map((exercise, exerciseIndex) => {
              const exerciseKey = String(exercise.exerciseId || exercise.id || exerciseIndex);
              const isExpanded = expandedId === exerciseKey;
              const exerciseDetails = detailsById[exerciseKey];
              const disableMoveRight = exerciseIndex >= plan.exercises.length - 1;

              return (
                <div key={exerciseKey} className="bg-neutral-800 border border-neutral-700 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="text-lg font-semibold">{exercise.name || exercise.exerciseName || `Exercise ${exerciseIndex + 1}`}</div>
                      <div className="text-xs text-gray-300">{exercise.muscleGroup || "Muscle"}</div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="bg-red-600 text-white text-xs px-3 py-1 rounded"
                        onClick={() => handleRemoveExercise(exerciseIndex)}
                      >
                        Remove
                      </button>
                      {!isEditing ? (
                        <button
                          className="bg-white text-black text-xs px-3 py-1 rounded"
                          onClick={() => handleToggleDetailsClick(exercise)}
                        >
                          {isExpanded ? "Hide details" : "Details"}
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-gray-300 uppercase">Sets</div>
                      {isEditing && editingField?.type === "sets" && editingField.idx === exerciseIndex ? (
                        <input
                          autoFocus
                          type="number"
                          className="w-full bg-transparent border-b border-white/50 focus:outline-none cursor-text"
                          value={exercise.sets ?? ""}
                          onChange={(event) => handleExerciseFieldChange(exerciseIndex, "sets", event.target.value)}
                          onBlur={onEndFieldEdit}
                          onKeyDown={handleEditableKeyDown}
                        />
                      ) : (
                        <span
                          className={isEditing ? "underline cursor-pointer" : ""}
                          onDoubleClick={() => isEditing && handleBeginFieldEdit({ type: "sets", idx: exerciseIndex })}
                        >
                          {exercise.sets ?? "-"}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-gray-300 uppercase">Reps</div>
                      {isEditing && editingField?.type === "reps" && editingField.idx === exerciseIndex ? (
                        <input
                          autoFocus
                          type="number"
                          className="w-full bg-transparent border-b border-white/50 focus:outline-none cursor-text"
                          value={exercise.reps ?? ""}
                          onChange={(event) => handleExerciseFieldChange(exerciseIndex, "reps", event.target.value)}
                          onBlur={onEndFieldEdit}
                          onKeyDown={handleEditableKeyDown}
                        />
                      ) : (
                        <span
                          className={isEditing ? "underline cursor-pointer" : ""}
                          onDoubleClick={() => isEditing && handleBeginFieldEdit({ type: "reps", idx: exerciseIndex })}
                        >
                          {exercise.reps ?? "-"}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-gray-300 uppercase">Weight</div>
                      {isEditing && editingField?.type === "weight" && editingField.idx === exerciseIndex ? (
                        <input
                          autoFocus
                          type="number"
                          className="w-full bg-transparent border-b border-white/50 focus:outline-none cursor-text"
                          value={exercise.weight ?? ""}
                          onChange={(event) => handleExerciseFieldChange(exerciseIndex, "weight", event.target.value)}
                          onBlur={onEndFieldEdit}
                          onKeyDown={handleEditableKeyDown}
                        />
                      ) : (
                        <span
                          className={isEditing ? "underline cursor-pointer" : ""}
                          onDoubleClick={() => isEditing && handleBeginFieldEdit({ type: "weight", idx: exerciseIndex })}
                        >
                          {exercise.weight ?? "-"}
                          {exercise.weight ? "kg" : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="flex gap-2 pt-2">
                      <button
                        className="flex-1 bg-white text-black font-semibold rounded py-2 text-sm disabled:opacity-50 cursor-pointer"
                        onClick={() => handleMoveExercise(exerciseIndex, -1)}
                        disabled={exerciseIndex === 0}
                      >
                        {"<"}
                      </button>
                      <button
                        className="flex-1 bg-white text-black font-semibold rounded py-2 text-sm disabled:opacity-50 cursor-pointer"
                        onClick={() => handleMoveExercise(exerciseIndex, 1)}
                        disabled={disableMoveRight}
                      >
                        {">"}
                      </button>
                    </div>
                  ) : null}

                  {isExpanded ? (
                    <div className="bg-black/30 border border-white/5 rounded p-2 text-xs text-gray-200">
                      {exerciseDetails?.error
                        ? exerciseDetails.error
                        : exerciseDetails
                        ? exerciseDetails.description || "No description available."
                        : "Loading details..."}
                    </div>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="text-sm text-gray-300">No exercises in this plan.</div>
          )}
        </div>

        {isEditing ? (
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <button
              className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:bg-neutral-100 cursor-pointer"
              onClick={handleAddMoreClick}
            >
              Add more
            </button>
            <button
              className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold shadow hover:bg-red-500 disabled:opacity-60 cursor-pointer"
              onClick={() => onDelete && onDelete(plan)}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete workout"}
            </button>
            <button
              className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold shadow hover:bg-yellow-300 cursor-pointer disabled:opacity-60"
              onClick={handleDoneClick}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Done"}
            </button>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <button
              className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold shadow hover:bg-yellow-300 cursor-pointer"
              onClick={handleStartClick}
            >
              Start
            </button>
            <button
              className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:bg-neutral-100 cursor-pointer"
              onClick={onStartEdit}
            >
              Edit
            </button>
            <button
              className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:bg-neutral-100 cursor-pointer"
              onClick={onClose}
            >
              Go back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
