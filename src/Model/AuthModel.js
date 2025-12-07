//AuthModel.js
//Metoder för authentisering, håller en user

import { formatUser,
    sendPasswordReset,
    signInUser,
    signOutUser,
    signUpUser, initAuthListener
 } from "../firebase/firebaseAuth"

export const authentication = {
    user: null,
    error: null, //behov?
    loading: false, //behov?

    //Metoder för signIn, signOut, SignUp, Reset....


};