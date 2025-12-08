//DocsModel.js
//Metoder för att spara användardata till firestore
//UserId hämtas från AuthModel.js (?)
//En workout som ska sparas: sparMetod(training.currentWorkout)

import {getUserProfile, 
    getUserWorkouts, 
    getWorkoutById, 
    deleteWorkoutFromFirebase, 
    saveUserProfile, 
    saveWorkoutToFirebase
} from "../Firebase/FirestoreModel"

export const firebase = {
    workouts: [], //Hämtade workouts från en användare sparas här
    userProfile: {}, //Hämtad användarprofil (borde ske på reaction)
    userLoggedin: false, //lägg 
    
}
