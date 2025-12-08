import { NavbarView } from "../views/navbarView.jsx";
import { observer } from "mobx-react-lite";

export const NavbarPresenter = observer(function NavbarRender({model}) {
  const firebase = model.firebase;

  return (<NavbarView 
            isLoggedIn = {firebase.isLoggedIn}
            username = {firebase.userProfile?.uid}/>); //Måste dubbelkollas om detta är username
  }
)
