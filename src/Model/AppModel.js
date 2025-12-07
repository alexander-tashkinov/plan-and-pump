//src/Model/AppModel.js
//Förslag: samla alla modeller i en övergripande modell som
// sedan skickas till Persistence. Via reaktioner kan vi sedan styra
// vad som ska sparas när något i modellerna ändras.

//Exempel spara träningspass:
//Användare trycker på "complete workout" i vyn
// Presenter anropar model.training.completeWorkout()
// workout.isCompleted sätts till true
// I persistence: checkCompletedWorkoutACB kontrollerar isCompleted
// saveWorkoutACB anropar firebase.saveWorkoutToFirestore(workout//data to save)

//kräver att firebase och authentication läggs till här också och 
// görs om till konstanter istället för en samling funktioner.
// Detta för att kunna hålla koll på t.ex userId (fbAuth) eller 
// en lista med hämtade workouts (firestoreModel) 

//Vid tex inloggning från vyn:
//Denna AppModel tillhandahålls till root som props
//Vid Tryck på login i vyn anropas en funktion i presenter som
//anropar props.authentication.login(email,password) (eller liknande).

//Vid tex tillagd övning i träningspasset:
// Vid tryck på lägg till övning i vyn:
// Anropas en funktion i presentern som anropar 
// props.training.addExerciseToCurrentWorkout(exercise)

//Mackan



import { model } from "./TrainingModel";
//import { firestoreModel } from "../Firebase/FirestoreModel.js";
//import { firebaseAuthModel } from "../Firebase/firebaseAuthModel.js";

export const appModel = {
    training: model,
    firebase: null, //FirestoreModel.js
    authentication : null, //FirebaseAuth.js
}