//mobxReactiveModel.js

//Kanske onödig, AT kollar på statemanegement.

import { model } from "./Model/TrainingModel";
import {observable,configure, reaction} from "mobx";
configure({enforceActions: "never"});

export const reactiveModel = observable(model);

window.trainingModel = reactiveModel; //DevTools console available



// side effect for auth state changes
// jag tänker vi behöver inte titta på auth state 
// eftersom när vi hämtar workouts så hämtar vi dem från en användare
// som är inloggad och när användaren saknas så finns det inga workouts att hämta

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
);
