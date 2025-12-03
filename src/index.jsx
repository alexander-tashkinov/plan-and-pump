import { createRoot } from "react-dom/client";
import { ReactRoot } from "./ReactRoot.jsx"
import { reactiveModel} from "/src/mobxReactiveModel.js"; 

createRoot(document.getElementById('root')).render( <ReactRoot model={reactiveModel} />);