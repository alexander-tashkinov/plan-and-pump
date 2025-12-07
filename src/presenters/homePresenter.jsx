import { HomeView } from "../views/homeView.jsx";
import { WelcomeView } from "../views/welcomeView.jsx";

//dummy variables to be replaces with data passed to the presenter
const loggedIn = false;

const HomePresenter = (props) => {
  const { model } = props;

  function userLoggedInACB() {
    return loggedIn; // Replace with actual authentication logic
  }

  if (!userLoggedInACB()) {
    return <WelcomeView />;
  }

  return <HomeView />;
};

export default HomePresenter;
