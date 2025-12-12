//profilePresenter.jsx
//Till för att en användare ska kunna se sin träningshistorik
//Hämta alla tidigare workouts för en användare från firebase

import { HistoryView } from "../views/historyView.jsx";

export default function ProfilePresenter() {
  return <HistoryView />;
}


/* För att toggla favorit: kalla 
model.firebase.setWorkoutFavorite(workoutId, true/false)
när man klickar på en favoritknapp.
Uppdaterar både lokalt och i Firestore.

För att rendera favoriter: hämta dem från 
model.firebase.getFavoriteWorkouts() 
(returnerar en array av workout-objekt med isFavorite: true).
*/