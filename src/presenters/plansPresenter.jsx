
import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { PlansView } from "../views/plansView.jsx";
import PlanView from "../views/planView.jsx";
import {
  fetchExerciseDetails,
  fetchMissingExerciseImages,
  normalizeExerciseFieldValue,
  swapExercises,
} from "../utils/plansUtil.js";

const PlansPresenter = observer(function PlansPresenter({ model }) {
  const firebase = model.firebase;
  const userId = firebase.currentUserId;
  const workouts = firebase.userWorkouts;
  const isLoading = firebase.loading;
  const error = firebase.error;

  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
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

  function onRefreshACB() {
    if (!userId) return;
    firebase.getUserWorkouts(userId);
  }

  async function onDeleteACB(plan) {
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

  function onRemoveExerciseACB(idx) {
    updateSelectedPlan((prev) => {
      const exercises = Array.isArray(prev.exercises) ? [...prev.exercises] : [];
      exercises.splice(idx, 1);
      return { ...prev, exercises };
    });
    setExpandedId(null);
  }

  function onMoveExerciseACB(idx, direction) {
    updateSelectedPlan((prev) => {
      const exercises = swapExercises(prev.exercises, idx, direction);
      if (exercises === prev.exercises) return prev;
      return { ...prev, exercises };
    });
    setExpandedId(null);
  }

  function onUpdateExerciseFieldACB(idx, field, value) {
    updateSelectedPlan((prev) => {
      const exercises = Array.isArray(prev.exercises) ? [...prev.exercises] : [];
      if (!exercises[idx]) return prev;
      const normalized = normalizeExerciseFieldValue(field, value);
      exercises[idx] = { ...exercises[idx], [field]: normalized };
      return { ...prev, exercises };
    });
  }

  function onUpdatePlanNameACB(name) {
    updateSelectedPlan((prev) => ({ ...prev, name }));
  }

  async function onSavePlanACB() {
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
      ?.map((ex) => ex.id || ex.exerciseId)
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

  async function onRequestDetailsACB(ex) {
    const exId = ex?.id ?? ex?.exerciseId;
    if (!exId) return null;
    const normalizedId = String(exId);
    if (detailsById[normalizedId]) return detailsById[normalizedId];
    setDetailsLoadingId(normalizedId);
    try {
      const data = await fetchExerciseDetails(exId);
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


  function onStartEditACB() {
    setIsEditing(true);
    setExpandedId(null);
    setEditingField(null);
  }

  async function onDoneACB() {
    setExpandedId(null);
    setEditingField(null);
    const ok = await onSavePlanACB();
    if (ok) {
      setIsEditing(false);
    }
  }

  function onBeginFieldEditACB(field) {
    setEditingField(field);
    setExpandedId(null);
  }

  function onEndFieldEditACB() {
    setEditingField(null);
  }

  async function onToggleDetailsACB(exercise) {
    if (!exercise) {
      setExpandedId(null);
      return;
    }
    const exId = exercise?.id ?? exercise?.exerciseId;
    if (!exId) return;
    const normalizedId = String(exId);

    setEditingField(null);

    if (expandedId === normalizedId) {
      setExpandedId(null);
      return;
    }

    if (!detailsById[normalizedId]) {
      await onRequestDetailsACB(exercise);
    }
    setExpandedId(normalizedId);
  }

  return (
    <>
      <PlansView
        userId={userId}
        workouts={workouts}
        isLoading={isLoading}
        error={error}
        onRefresh={onRefreshACB}
        onSelect={setSelectedPlan}
      />

      {selectedPlan ? (
        <PlanView
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onDelete={onDeleteACB}
          isDeleting={isDeleting}
          isSaving={isSaving}
          exerciseImages={exerciseImages}
          detailsById={detailsById}
          detailsLoadingId={detailsLoadingId}
          onRemoveExercise={onRemoveExerciseACB}
          onMoveExercise={onMoveExerciseACB}
          onUpdateExerciseField={onUpdateExerciseFieldACB}
          onUpdatePlanName={onUpdatePlanNameACB}
          isEditing={isEditing}
          expandedId={expandedId}
          editingField={editingField}
          onStartEdit={onStartEditACB}
          onDone={onDoneACB}
          onBeginFieldEdit={onBeginFieldEditACB}
          onEndFieldEdit={onEndFieldEditACB}
          onToggleDetails={onToggleDetailsACB}
          onStartWorkout={undefined}
          onAddMore={undefined}
        />
      ) : null}
    </>
  );
});

export default PlansPresenter;
