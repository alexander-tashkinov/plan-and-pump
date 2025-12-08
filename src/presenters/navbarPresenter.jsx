import { NavbarView } from "../views/navbarView.jsx";
import { observer } from "mobx-react-lite";

//Förberett för conditional rendering i navbarView //Mackan

export const NavbarPresenter = observer(function NavbarRender({model}) {
  const firebase = model.firebase;

  return (<NavbarView 
            isLoggedIn = {firebase.isLoggedIn}
            username = {firebase.placeholderUsername}/>); //ska bytas till firebase.userProfile.username ellerliknande
  }
)
