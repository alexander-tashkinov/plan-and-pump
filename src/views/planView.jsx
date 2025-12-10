import { useEffect, useRef, useState } from "react";
import { placeholder } from "../utils/exploreUtils.js";
import { stripHtml, getClientX } from "../utils/plansUtil.js";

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
  const [scaledIn, setScaledIn] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragScrollLeft, setDragScrollLeft] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    setScaledIn(false);
    const t = setTimeout(() => setScaledIn(true), 0);
    return () => clearTimeout(t);
  }, [plan?.id]);

  if (!plan) return null;

  function handleDragStart(event) {
    const slider = scrollRef.current;
    if (!slider) return;
    setIsDragging(true);
    setDragStartX(getClientX(event));
    setDragScrollLeft(slider.scrollLeft);
  }

  function handleDragMove(event) {
    if (!isDragging) return;
    const slider = scrollRef.current;
    if (!slider) return;
    const x = getClientX(event);
    const walk = dragStartX - x;
    slider.scrollLeft = dragScrollLeft + walk;
    event.preventDefault();
  }

  function handleDragEnd() {
    setIsDragging(false);
  }

  function handlePlanNameChange(e) {
    onUpdatePlanName && onUpdatePlanName(e.target.value);
  }

  function handleExerciseFieldChange(idx, field, rawValue) {
    onUpdateExerciseField && onUpdateExerciseField(idx, field, rawValue);
  }

  function handleEditableKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      onEndFieldEdit && onEndFieldEdit();
    }
  }

  function handleRemoveExercise(idx, cardId) {
    onRemoveExercise && onRemoveExercise(idx);
  }

  function handleMoveExercise(idx, direction) {
    onMoveExercise && onMoveExercise(idx, direction);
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
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center px-4"
      onClick={onClose}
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
        style={{ transform: scaledIn ? "scale(1)" : "scale(0.9)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title / Plan name */}
        <div className="text-center text-3xl font-semibold mb-6 flex items-center justify-center gap-2">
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

        {/* Exercises slider (drag-to-scroll) */}
        <div
          ref={scrollRef}
          className={`overflow-x-auto pb-4 scroll-slim ${
            isDragging ? "select-none cursor-grabbing" : "cursor-grab"
          }`}
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
        >
          <div className="flex gap-4 min-w-full">
            {Array.isArray(plan.exercises) && plan.exercises.length ? (
              plan.exercises.map((ex, idx) => {
                const cardId = String(ex.exerciseId || ex.id || `${ex.name}-${idx}`);
                const isExpanded = expandedId === cardId;
                const details = detailsById[cardId];
                const rightDisabled = idx >= plan.exercises.length - 1;

                return (
                  <div
                    key={cardId}
                    className={`relative min-h-[16rem] rounded-xl bg-neutral-800 shadow-md overflow-hidden text-white transition-all duration-200 ${
                      isExpanded
                        ? "min-w-[28rem] md:min-w-[36rem] flex-[0_0_auto]"
                        : "w-48 min-w-[12rem]"
                    }`}
                    style={{
                      backgroundImage: `url(${exerciseImages[ex.id || ex.exerciseId] || placeholder})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="absolute inset-0 bg-black/60" />
                    <div
                      className={`relative p-3 text-sm h-full flex ${
                        isExpanded ? "flex-col md:flex-row gap-3" : "flex-col"
                      }`}
                    >
                      {/* Left / main info */}
                      <div
                        className={`flex-1 flex flex-col space-y-1 ${
                          isExpanded ? "md:max-w-[55%]" : ""
                        }`}
                      >
                        <div className="text-lg font-semibold mb-1">
                          {ex.name || ex.exerciseName || `Exercise ${idx + 1}`}
                        </div>
                        <div className="font-semibold text-yellow-400 flex items-center gap-1">
                          {ex.muscleGroup || "Muscle"}
                        </div>

                        {/* Sets */}
                        <div>
                          {isEditing &&
                          editingField?.type === "sets" &&
                          editingField.idx === idx ? (
                            <input
                              autoFocus
                              type="number"
                              className="w-full bg-transparent border-b border-white/50 focus:outline-none cursor-text"
                              value={ex.sets ?? ""}
                              onChange={(e) =>
                                handleExerciseFieldChange(idx, "sets", e.target.value)
                              }
                              onBlur={onEndFieldEdit}
                              onKeyDown={handleEditableKeyDown}
                            />
                          ) : (
                            <span
                              className={isEditing ? "underline cursor-pointer" : ""}
                              onDoubleClick={() =>
                                isEditing &&
                                handleBeginFieldEdit({ type: "sets", idx })
                              }
                            >
                              Sets: {ex.sets ?? "-"}
                            </span>
                          )}
                        </div>

                        {/* Reps */}
                        <div>
                          {isEditing &&
                          editingField?.type === "reps" &&
                          editingField.idx === idx ? (
                            <input
                              autoFocus
                              type="number"
                              className="w-full bg-transparent border-b border-white/50 focus:outline-none cursor-text"
                              value={ex.reps ?? ""}
                              onChange={(e) =>
                                handleExerciseFieldChange(idx, "reps", e.target.value)
                              }
                              onBlur={onEndFieldEdit}
                              onKeyDown={handleEditableKeyDown}
                            />
                          ) : (
                            <span
                              className={isEditing ? "underline cursor-pointer" : ""}
                              onDoubleClick={() =>
                                isEditing &&
                                handleBeginFieldEdit({ type: "reps", idx })
                              }
                            >
                              Reps: {ex.reps ?? "-"}
                            </span>
                          )}
                        </div>

                        {/* Weight */}
                        <div>
                          {isEditing &&
                          editingField?.type === "weight" &&
                          editingField.idx === idx ? (
                            <input
                              autoFocus
                              type="number"
                              className="w-full bg-transparent border-b border-white/50 focus:outline-none cursor-text"
                              value={ex.weight ?? ""}
                              onChange={(e) =>
                                handleExerciseFieldChange(idx, "weight", e.target.value)
                              }
                              onBlur={onEndFieldEdit}
                              onKeyDown={handleEditableKeyDown}
                            />
                          ) : (
                            <span
                              className={isEditing ? "underline cursor-pointer" : ""}
                              onDoubleClick={() =>
                                isEditing &&
                                handleBeginFieldEdit({ type: "weight", idx })
                              }
                            >
                              Weight: {ex.weight ?? "-"}
                              {ex.weight ? "kg" : ""}
                            </span>
                          )}
                        </div>

                        {/* Bottom buttons on card */}
                        <div className="mt-auto">
                          {isEditing ? (
                            <div className="space-y-2">
                              <div className="flex gap-2">
                                <button
                                  className="flex-1 bg-white text-black font-semibold rounded py-2 text-sm disabled:opacity-50 cursor-pointer"
                                  onClick={() => handleMoveExercise(idx, -1)}
                                  disabled={idx === 0}
                                  title="Move left"
                                >
                                  {"<"}
                                </button>
                                <button
                                  className="flex-1 bg-white text-black font-semibold rounded py-2 text-sm disabled:opacity-50 cursor-pointer"
                                  onClick={() => handleMoveExercise(idx, 1)}
                                  disabled={rightDisabled}
                                  title="Move right"
                                >
                                  {">"}
                                </button>
                              </div>
                              <button
                                className="w-full bg-yellow-400 text-black font-semibold rounded py-2 text-sm cursor-pointer"
                                onClick={() => handleRemoveExercise(idx, cardId)}
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <div>
                              <button
                                className="w-full bg-white text-black font-semibold rounded py-2 text-sm cursor-pointer"
                                onClick={() => handleToggleDetailsClick(ex)}
                              >
                                {isExpanded
                                  ? "Hide details"
                                  : detailsLoadingId === cardId
                                  ? "Loading..."
                                  : "Details"}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right / expanded details */}
                      {isExpanded ? (
                        <div className="flex-1 bg-black/30 border border-white/5 rounded-lg p-3 space-y-2 overflow-auto">
                          {details?.error ? (
                            <div className="text-red-300 text-sm">{details.error}</div>
                          ) : details ? (
                            <>
                              <div className="text-sm">
                                Muscles:{" "}
                                {details.muscles?.map?.((m) => m.name).join(", ") ||
                                  "N/A"}
                              </div>
                              <div className="text-xs text-gray-200 leading-relaxed whitespace-pre-wrap">
                                {stripHtml(details.description) ||
                                  "No description available."}
                              </div>
                            </>
                          ) : (
                            <div className="text-sm text-gray-300">
                              Loading details...
                            </div>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-sm text-gray-300">No exercises in this plan.</div>
            )}
          </div>
        </div>

        {/* Bottom action bar */}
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
