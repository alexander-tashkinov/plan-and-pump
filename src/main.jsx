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
    appModel.firebase.authReady = true;
    appModel.firebase.setErrorMessage(error.message || String(error));
  }
);

createRoot(document.getElementById("root")).render(<ReactRoot model={appModel} />) //Modellen skickas till root som parameter från mobx
