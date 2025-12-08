//main.jsx

import { appModel } from "./Model/AppModel";
import { ReactRoot } from "./presenters/ReactRoot";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<ReactRoot model={appModel} />) //Modellen skickas till root som parameter från mobx