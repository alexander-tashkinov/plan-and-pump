import { HomeView } from "../views/homeView.jsx";
import { WelcomeView } from "../views/welcomeView.jsx";
import { CreateAccountFormView } from "../views/createAccountFormView.jsx";
import {LoginFormView } from "../views/loginFormView.jsx";

//dummy variables to be replaces with data passed to the presenter
const loggedIn = false;
const joinNow = false;
const logIn = false;

const HomePresenter = (props) => {
  const { model } = props;

  function userLoggedInACB() {
    return model.firebase.isLoggedIn; //Checks UsrDataMC.js if user is logged in
  }

  function joinNowACB() {
    return joinNow; // Replace with actual logic to determine if user clicked "Join Now"
  }

  function logInACB() {
    return logIn; // Replace with actual logic to determine if user clicked "Log In"
  }

  if (!userLoggedInACB()) {
    return (
      <>
        <WelcomeView />
        {joinNowACB() ? <CreateAccountFormView /> : logInACB() ? <LoginFormView /> : null}
      </>
    );
  }

  return <HomeView />;
};

export default HomePresenter;
