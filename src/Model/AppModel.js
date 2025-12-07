//src/Model/AppModel.js
//Förslag: samla alla modeller i en övergripande modell som
// sedan skickas till Persistence. Via reaktioner kan vi sedan styra
// vad som ska sparas när något i modellerna ändras.

import { model } from "./TrainingModel";

export const appModel = {
    training: model,
    firebase: null,
    authentication : null,
}