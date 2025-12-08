import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from "./firebase.js";

// Formatterar Firebase user till ett enklare objekt
export const formatUser = (fbUser) => {
  if (!fbUser) return null;
  return {
    uid: fbUser.uid,
    email: fbUser.email,
    displayName: fbUser.displayName,
    photoURL: fbUser.photoURL,
  };
};

// onAuthStateChanged(auth, ...) → returnerar unsubscribe
export const initAuthListener = (onChange, onError) =>
  onAuthStateChanged(
    auth,
    (fbUser) => onChange(formatUser(fbUser)),
    onError
    //sätt isLoggedin = true; för conditional rendering
  );

// createUserWithEmailAndPassword(auth, email, password).then(...).catch(...)
export const signUpUser = ({ email, password, displayName }) =>
  createUserWithEmailAndPassword(auth, email, password)
    .then(async (userCredential) => {
      if (displayName) {
        await updateProfile(userCredential.user, { displayName });
      }
      return { userCredential, user: formatUser(userCredential.user) };
    })
    .catch((error) => ({
      error,
      errorCode: error.code,
      errorMessage: error.message,
    }));

// signInWithEmailAndPassword(auth, email, password).then(...).catch(...)
export const signInUser = ({ email, password }) =>
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => ({
      userCredential,
      user: formatUser(userCredential.user),
    }))
    .catch((error) => ({
      error,
      errorCode: error.code,
      errorMessage: error.message,
    }));

// signOut(auth).then(...).catch(...)
export const signOutUser = () =>
  signOut(auth)
    .then(() => ({ user: null }))
    .catch((error) => ({
      error,
      errorCode: error.code,
      errorMessage: error.message,
    }));

export const sendPasswordReset = (email) =>
  sendPasswordResetEmail(auth, email)
    .then(() => ({ success: true }))
    .catch((error) => ({
      error,
      errorCode: error.code,
      errorMessage: error.message,
    }
)
);