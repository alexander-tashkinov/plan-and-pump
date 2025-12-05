import { Home } from "../views/home.jsx";
import { Wellcome } from "../views/wellcome.jsx";

//dummy variables to be replaces with data passed to the presenter
  const  loggedIn = true;


const HomePresenter = (props) => {
  
  function userLoggedInACB() {
    return loggedIn; // Replace with actual authentication logic
  }
  
  if(!userLoggedInACB()) {
    return <Wellcome />;
  }

  return <Home />;
};

export default HomePresenter;
