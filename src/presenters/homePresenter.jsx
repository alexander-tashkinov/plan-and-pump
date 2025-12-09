import { useState } from "react";
import { observer } from "mobx-react-lite";
import { HomeView } from "../views/homeView.jsx";
import { WelcomeView } from "../views/welcomeView.jsx";
import { CreateAccountFormView } from "../views/createAccountFormView.jsx";
import { LoginFormView } from "../views/loginFormView.jsx";
import { signInUser, signUpUser } from "../firebase/firebaseAuth.js";

// Handles the welcome/login/signup flow and updates Firebase auth.
const HomePresenter = observer(function HomePresenter({ model }) {
  const firebaseModel = model?.firebase;
  const user = firebaseModel?.currentUser;

  // UI state for which auth screen to show
  const [mode, setMode] = useState("welcome"); // welcome | login | signup

  // Controlled login inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Controlled signup inputs
  const [signupDisplayName, setSignupDisplayName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // UX state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  function resetForms() {
    setLoginEmail("");
    setLoginPassword("");
    setSignupDisplayName("");
    setSignupEmail("");
    setSignupPassword("");
  }

  function goToWelcome() {
    setMode("welcome");
    setError(null);
    setIsLoading(false);
  }

  async function onLoginSubmitACB({ email, password }) {
    setIsLoading(true);
    setError(null);
    const result = await signInUser({ email, password });
    if (result?.error) {
      setError(result.errorMessage || "Could not log in.");
    } else {
      resetForms();
      goToWelcome();
    }
    setIsLoading(false);
  }

  async function onSignupSubmitACB({ displayName, email, password }) {
    setIsLoading(true);
    setError(null);
    const result = await signUpUser({ displayName, email, password });
    if (result?.error) {
      setError(result.errorMessage || "Could not create account.");
    } else {
      resetForms();
      goToWelcome();
    }
    setIsLoading(false);
  }

  // Logged-in users go straight to the home view
  if (user) {
    return <HomeView />;
  }

  if (mode === "login") {
    return (
      <LoginFormView
        email={loginEmail}
        password={loginPassword}
        onEmailChange={setLoginEmail}
        onPasswordChange={setLoginPassword}
        onSubmit={onLoginSubmitACB}
        onCancel={goToWelcome}
        isLoading={isLoading}
        error={error}
      />
    );
  }

  if (mode === "signup") {
    return (
      <CreateAccountFormView
        displayName={signupDisplayName}
        email={signupEmail}
        password={signupPassword}
        onDisplayNameChange={setSignupDisplayName}
        onEmailChange={setSignupEmail}
        onPasswordChange={setSignupPassword}
        onSubmit={onSignupSubmitACB}
        onCancel={goToWelcome}
        isLoading={isLoading}
        error={error}
      />
    );
  }

  return (
    <WelcomeView
      onJoinNow={() => setMode("signup")}
      onLogin={() => setMode("login")}
    />
  );
});

export default HomePresenter;
