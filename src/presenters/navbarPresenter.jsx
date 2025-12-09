import { NavbarView } from "../views/navbarView.jsx";
import { observer } from "mobx-react-lite";
import { signOutUser } from "../firebase/firebaseAuth.js";

// Nav connected to Firebase auth state
export const NavbarPresenter = observer(function NavbarRender({model}) {
  const firebase = model.firebase;
  const user = firebase.currentUser;

  async function onSignOutACB() {
    await signOutUser();
  }

  return (
    <NavbarView 
      user={user}
      onSignOut={onSignOutACB}
    />
  );
});
