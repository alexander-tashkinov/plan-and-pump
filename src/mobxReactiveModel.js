//mobxReactiveModel.js

import { model } from "./TrainingModel";
import {observable,configure, reaction} from "mobx";
configure({enforceActions: "never"});

export const reactiveModel = observable(model);

window.trainingModel = reactiveModel; //DevTools console available



