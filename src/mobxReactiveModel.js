//mobxReactiveModel.js

//Kanske onödig, AT kollar på statemanegement.

import { model } from "./Model/TrainingModel";
import {observable,configure, reaction} from "mobx";
configure({enforceActions: "never"});

export const reactiveModel = observable(model);

window.trainingModel = reactiveModel; //DevTools console available
