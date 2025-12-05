//main.jsx

import { reactiveModel } from "./mobxReactiveModel";
import { ReactRoot } from "./presenters/ReactRoot";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<ReactRoot model={reactiveModel} />) //Modellen skickas till root som parameter från mobx