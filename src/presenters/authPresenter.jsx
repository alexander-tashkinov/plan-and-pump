import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { HomeView } from "../views/homeView.jsx";
import { WelcomeView } from "../views/welcomeView.jsx";
import { CreateAccountFormView } from "../views/createAccountFormView.jsx";
import { LoginFormView } from "../views/loginFormView.jsx";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.js";

// Auth flow presenter (welcome/login/signup) using Firebase Auth SDK
const AuthPresenter = observer(function AuthPresenter({ model, initialMode }) {
  const firebaseModel = model?.firebase;
  const user = firebaseModel?.currentUser;

  // UI state for which auth screen to show
  const startMode =
    initialMode === "login" || initialMode === "signup"
      ? initialMode
      : "welcome";
  const [mode, setMode] = useState(startMode); // welcome | login | signup

  // Sync mode if initialMode changes (e.g., navigating to /login)
  useEffect(() => {
    const next =
      initialMode === "login" || initialMode === "signup"
        ? initialMode // är initialMode "login" eller "signup" sätts det, annars "welcome"
        : "welcome";  //
    setMode(next);    //
  }, [initialMode]);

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

  const showingForm = mode === "login" || mode === "signup";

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
    try {
      await signInWithEmailAndPassword(auth, email, password);
      resetForms();
      goToWelcome();
    } catch (err) {
      setError(err?.message || "Could not log in.");
    } finally {
      setIsLoading(false);
    }
  }

  async function onSignupSubmitACB({ displayName, email, password }) {
    setIsLoading(true);
    setError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) {
        await updateProfile(cred.user, { displayName });
      }
      resetForms();
      goToWelcome();
    } catch (err) {
      setError(err?.message || "Could not create account.");
    } finally {
      setIsLoading(false);
    }
  }

  // Logged-in users go straight to the home view
  if (user) {
    return <HomeView />;
  }

  return (
    <div className="relative min-h-screen">
      <WelcomeView
        onJoinNow={() => setMode("signup")}
        onLogin={() => setMode("login")}
      />

      {showingForm ? (
        <div
          className="absolute inset-0 flex items-center justify-center px-4 py-8 bg-transparent"
          onClick={goToWelcome}
        >
          <style>
            {`@keyframes authScaleIn { from { transform: scale(0.9);} to { transform: scale(1);} }`}
          </style>
          <div
            key={`auth-modal-${mode}-${showingForm}`}
            className="w-full max-w-md bg-black/80 border border-neutral-800 rounded-2xl shadow-2xl p-6 animate-[authScaleIn_0.2s_ease-out_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {mode === "login" ? (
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
            ) : (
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
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
});

export default AuthPresenter;
