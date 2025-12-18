import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { HistoryView } from "../views/historyView.jsx";
import PlanView from "../views/planView.jsx";
import { HistoryViewDetailed } from "../views/historyViewDetailed.jsx";
import {
  fetchExerciseDetails,
  fetchMissingExerciseImages,
  normalizeExerciseFieldValue,
  swapExercises,
} from "../utils/plansUtil.js";

const ProfilePresenter = observer(function ProfilePresenter({ model }) {
  const firebase = model.firebase;
  const userId = firebase.currentUserId;
  const workouts = firebase.userWorkouts;
  const isLoading = firebase.loading;
  const error = firebase.error;

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [exerciseImages, setExerciseImages] = useState({});
  const [detailsById, setDetailsById] = useState({});
  const [detailsLoadingId, setDetailsLoadingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [editingField, setEditingField] = useState(null);

  useEffect(() => {
    if (!userId) return;
    firebase.getUserWorkouts(userId);
  }, [firebase, userId]);

  function refreshWorkouts() {
    if (!userId) return;
    firebase.getUserWorkouts(userId);
  }

  async function deletePlan(plan) {
    if (!userId || !plan?.id) return;
    setIsDeleting(true);
    try {
      const result = await firebase.deleteWorkoutFromFirebase(userId, plan.id);
      if (result?.success) {
        await firebase.getUserWorkouts(userId);
        setSelectedPlan(null);
      }
    } finally {
      setIsDeleting(false);
    }
  }

  function updateSelectedPlan(updater) {
    setSelectedPlan((prev) => {
      if (!prev) return prev;
      const next = typeof updater === "function" ? updater(prev) : updater;
      return next;
    });
  }

  function removeExercise(exerciseIndex) {
    updateSelectedPlan((prev) => {
      const exercises = Array.isArray(prev.exercises) ? [...prev.exercises] : [];
      exercises.splice(exerciseIndex, 1);
      return { ...prev, exercises };
    });
    setExpandedId(null);
  }

  function moveExercise(exerciseIndex, direction) {
    updateSelectedPlan((prev) => {
      const exercises = swapExercises(prev.exercises, exerciseIndex, direction);
      if (exercises === prev.exercises) return prev;
      return { ...prev, exercises };
    });
    setExpandedId(null);
  }

  function updateExerciseField(exerciseIndex, field, value) {
    updateSelectedPlan((prev) => {
      const exercises = Array.isArray(prev.exercises) ? [...prev.exercises] : [];
      if (!exercises[exerciseIndex]) return prev;
      const normalized = normalizeExerciseFieldValue(field, value);
      exercises[exerciseIndex] = { ...exercises[exerciseIndex], [field]: normalized };
      return { ...prev, exercises };
    });
  }

  function updatePlanName(name) {
    updateSelectedPlan((prev) => ({ ...prev, name }));
  }

  async function savePlan() {
    if (!userId || !selectedPlan?.id) return false;
    setIsSaving(true);
    try {
      const result = await firebase.saveWorkoutToFirebase(userId, selectedPlan);
      if (result?.success) {
        await firebase.getUserWorkouts(userId);
        setSelectedPlan((prev) => ({ ...(prev || {}), ...(result.data || {}) }));
        return true;
      }
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    setDetailsById({});
    setDetailsLoadingId(null);
    setIsEditing(false);
    setExpandedId(null);
    setEditingField(null);
  }, [selectedPlan?.id]);

  const exerciseIdsKey =
    selectedPlan?.exercises
      ?.map((exercise) => exercise.id || exercise.exerciseId)
      .filter(Boolean)
      .join("|") || "";

  useEffect(() => {
    if (!selectedPlan?.exercises?.length) return;
    (async () => {
      const newImages = await fetchMissingExerciseImages(
        selectedPlan.exercises,
        exerciseImages
      );
      if (Object.keys(newImages).length) {
        setExerciseImages((prev) => ({ ...prev, ...newImages }));
      }
    })();
  }, [exerciseIdsKey, selectedPlan?.id, exerciseImages, selectedPlan?.exercises]);

  async function requestDetails(exercise) {
    const exerciseId = exercise?.id ?? exercise?.exerciseId;
    if (!exerciseId) return null;
    const normalizedId = String(exerciseId);
    if (detailsById[normalizedId]) return detailsById[normalizedId];
    setDetailsLoadingId(normalizedId);
    try {
      const data = await fetchExerciseDetails(exerciseId);
      setDetailsById((prev) => ({ ...prev, [normalizedId]: data }));
      return data;
    } catch (_err) {
      setDetailsById((prev) => ({
        ...prev,
        [normalizedId]: { error: "Could not load details" },
      }));
      return null;
    } finally {
      setDetailsLoadingId(null);
    }
  }

  function startEdit() {
    setIsEditing(true);
    setExpandedId(null);
    setEditingField(null);
  }

  async function doneEdit() {
    setExpandedId(null);
    setEditingField(null);
    const ok = await savePlan();
    if (ok) {
      setIsEditing(false);
    }
  }

  function beginFieldEdit(field) {
    setEditingField(field);
    setExpandedId(null);
  }

  function endFieldEdit() {
    setEditingField(null);
  }

  async function toggleDetails(exercise) {
    if (!exercise) {
      setExpandedId(null);
      return;
    }
    const exerciseId = exercise?.id ?? exercise?.exerciseId;
    if (!exerciseId) return;
    const normalizedId = String(exerciseId);

    setEditingField(null);

    if (expandedId === normalizedId) {
      setExpandedId(null);
      return;
    }

    if (!detailsById[normalizedId]) {
      await requestDetails(exercise);
    }
    setExpandedId(normalizedId);
  }

  return (
    <>
      <HistoryViewDetailed
        userId={userId}
        workouts={workouts}
        isLoading={isLoading}
        error={error}
        onRefresh={refreshWorkouts}
        onSelect={setSelectedPlan}
      />

      {selectedPlan ? (
        <PlanView
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onDelete={deletePlan}
          isDeleting={isDeleting}
          isSaving={isSaving}
          exerciseImages={exerciseImages}
          detailsById={detailsById}
          detailsLoadingId={detailsLoadingId}
          onRemoveExercise={removeExercise}
          onMoveExercise={moveExercise}
          onUpdateExerciseField={updateExerciseField}
          onUpdatePlanName={updatePlanName}
          isEditing={isEditing}
          expandedId={expandedId}
          editingField={editingField}
          onStartEdit={startEdit}
          onDone={doneEdit}
          onBeginFieldEdit={beginFieldEdit}
          onEndFieldEdit={endFieldEdit}
          onToggleDetails={toggleDetails}
          onStartWorkout={undefined}
          onAddMore={undefined}
        />
      ) : null}
    </>
  );
});

export default ProfilePresenter;
