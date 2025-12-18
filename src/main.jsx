//main.jsx

import { appModel } from "./Model/AppModel";
import { ReactRoot } from "./presenters/ReactRoot";
import { createRoot } from "react-dom/client";
import { initAuthListener } from "./firebase/firebaseAuth.js";
import { reaction } from "mobx";

window.appModel = appModel; //tillgänglig i devtools
// Keep Firebase auth state in sync with the MobX model
initAuthListener(
  (user) => appModel.firebase.setCurrentUser(user),
  (error) => {
    console.error("Auth listener error", error);
    appModel.firebase.authReady = true;
    appModel.firebase.setErrorMessage(error.message || String(error));
  }
);

// Cross-device sync via Firestore (onSnapshot + debounced saves)
let unsubscribeUi = null;
let unsubscribeDraft = null;
let disposeDraftSave = null;
let lastRemoteSearchJson = null;
let lastRemoteWorkoutJson = null;
let syncToken = 0;

reaction(
  () => appModel.firebase.currentUserId,
  (userId) => {
    syncToken += 1;
    const token = syncToken;

    // Cleanup old listeners/reactions
    if (unsubscribeUi) {
      unsubscribeUi();
      unsubscribeUi = null;
    }
    if (unsubscribeDraft) {
      unsubscribeDraft();
      unsubscribeDraft = null;
    }
    if (disposeDraftSave) {
      disposeDraftSave();
      disposeDraftSave = null;
    }
    lastRemoteSearchJson = null;
    lastRemoteWorkoutJson = null;

    if (!userId) return;

    // Subscribe to remote UI state
    unsubscribeUi = appModel.firebase.subscribeExploreUiState(
      userId,
      (searchParams) => {
        if (token !== syncToken) return;
        const normalized = searchParams && typeof searchParams === "object" ? searchParams : {};
        const json = JSON.stringify(normalized);
        const localJson = JSON.stringify(appModel.training.searchParams ?? {});
        if (json === localJson) return;
        lastRemoteSearchJson = json;
        appModel.training.searchParams = normalized;
        appModel.training.runFullSearch && appModel.training.runFullSearch(
          appModel.training.searchParams?.name__search,
          appModel.training.searchParams?.filters
        );
      }
    );

    // Subscribe to remote draft workout
    unsubscribeDraft = appModel.firebase.subscribeDraftWorkout(
      userId,
      (draftWorkout) => {
        if (token !== syncToken) return;
        const normalized =
          draftWorkout && typeof draftWorkout === "object" ? draftWorkout : null;
        const json = JSON.stringify(normalized);
        const localJson = JSON.stringify(appModel.training.currentWorkout ?? null);
        if (json === localJson) return;
        lastRemoteWorkoutJson = json;
        if (appModel.training.applyDraftWorkout) {
          appModel.training.applyDraftWorkout(normalized);
        } else {
          appModel.training.currentWorkout = normalized ?? appModel.training.createEmptyWorkout();
        }
      }
    );

    // Debounced local -> remote sync for draft workout only
    disposeDraftSave = reaction(
      () => JSON.stringify(appModel.training.currentWorkout ?? null),
      (json) => {
        if (json === lastRemoteWorkoutJson) return;
        lastRemoteWorkoutJson = json;
        appModel.firebase.saveDraftWorkout(JSON.parse(json), userId);
      },
      { delay: 800 }
    );
  }
);

createRoot(document.getElementById("root")).render(<ReactRoot model={appModel} />) //Modellen skickas till root som parameter från mobx
