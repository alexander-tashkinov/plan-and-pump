//main.jsx

import { appModel } from "./Model/AppModel";
import { ReactRoot } from "./presenters/ReactRoot";
import { createRoot } from "react-dom/client";
import { initAuthListener } from "./firebase/firebaseAuth.js";

window.appModel = appModel; //tillgänglig i devtools
// Keep Firebase auth state in sync with the MobX model
initAuthListener(
  (user) => appModel.firebase.setCurrentUser(user),
  (error) => {
    console.error("Auth listener error", error);
    appModel.firebase.setErrorMessage(error.message || String(error));
  }
);

createRoot(document.getElementById("root")).render(<ReactRoot model={appModel} />) //Modellen skickas till root som parameter från mobx

//_________________ ALEX REACTION KOD ________________________
// side effect for auth state changes
// jag tänker vi behöver inte titta på auth state 
// eftersom när vi hämtar workouts så hämtar vi dem från en användare
// som är inloggad och när användaren saknas så finns det inga workouts att hämta

/*
import { initAuthListener } from "./firebase/firebaseAuth.js";

// Keep auth state in sync with Firebase
initAuthListener(
  (user) => reactiveModel.setCurrentUser(user),
  (error) => console.error("Auth listener error", error)
);

// Side effect: when login state changes, fetch that user's workouts
reaction(
  () => reactiveModel.currentUserId,
  (userId) => {
    reactiveModel.fetchWorkoutsForCurrentUser(userId);
  }
);*/
