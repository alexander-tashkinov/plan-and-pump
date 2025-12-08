//AuthModel.js
//Metoder för authentisering, håller en user
//https://jottup.com/reactjs/implement-mobx-in-react-best-practices

import { formatUser,
    sendPasswordReset,
    signInUser,
    signOutUser,
    signUpUser, initAuthListener
 } from "../firebase/firebaseAuth"

export const authentication = {
    user: null,
    loading: false,
    error: null,

};