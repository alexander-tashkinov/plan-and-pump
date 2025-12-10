//plansPresenter.jsx
//Se och redigera sina träningsplaner

import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { PlansView } from "../views/plansView.jsx";

const PlansPresenter = observer(function PlansPresenter({ model }) {
  const firebase = model.firebase;
  const userId = firebase.currentUserId;
  const workouts = firebase.userWorkouts;
  const isLoading = firebase.loading;
  const error = firebase.error;

  useEffect(() => {
    if (!userId) return;
    firebase.getUserWorkouts(userId);
  }, [firebase, userId]);

  function handleRefresh() {
    if (!userId) return;
    firebase.getUserWorkouts(userId);
  }

  return (
    <PlansView
      userId={userId}
      workouts={workouts}
      isLoading={isLoading}
      error={error}
      onRefresh={handleRefresh}
    />
  );
});

export default PlansPresenter;
