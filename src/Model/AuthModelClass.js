import { makeAutoObservable } from "mobx"

import { formatUser,
    sendPasswordReset,
    signInUser,
    signOutUser,
    signUpUser, initAuthListener
 } from "../firebase/firebaseAuth"

 export class AuthenticationModel{
    user = null;
    error = null;
    loading = false;

    constructor(){
        makeAutoObservable(this);
    }


 }