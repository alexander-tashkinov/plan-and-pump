import { makeAutoObservable } from "mobx"

//Anropar funktioner från firebaseAuth.js
//Sparar användare i user
//Metoderna returnerar result som har error men sparar även i error-attribut
//Var lite osäker på vad som är bäst så detta kan man välja själv
//Har en loading attribut, kan användas i ui om man vill


//Denna tas bort motsvarande funktioner importeras till presenter direkt

import { formatUser,
    sendPasswordReset,
    signInUser,
    signOutUser,
    signUpUser, initAuthListener
 } from "../firebase/firebaseAuth"

 export class AuthenticationModel{
    user = { uid: null, email: null, displayName: null, photoURL: null };
    error = null;
    loading = false;
    unsubscribe = null; //listener

    constructor(){
        makeAutoObservable(this);

        //start listener on creation
        this.unsubscribe = initAuthListener(
            this.handleAuthChange.bind(this), this.handleAuthError.bind(this)
        )
    }

    resetUser(){
        this.user.displayName = null;
        this.user.uid = null;
        this.user.email = null;
        this.user.photoURL = null;
    }

    handleAuthChange(fbUser){
        this.user = fbUser; //Formatteras i initAuthlistener
    }

    handleAuthError(error){
        this.error = error?.message || "Auth Listener error"
    }

    /**
     * Calls signUpUser, sets user attribute to the newly created user
     * @param {*} param
     * @returns the result of the signUp either an user or error
     */
    async register({email, password, displayName}){
        this.loading = true;
        const result = await signUpUser({email, password, displayName}); //Ej password i model??
        this.loading = false;
        if(result.error){
            this.error = result.errorMessage;
        } else {
            this.user = result.user;
        }
        return result;
    }

    async login({email, password}){
        this.loading = true;
        const result = await signInUser({email, password});
        this.loading = false;

        if(result.error){
            this.error = result.errorMessage;
        }else {
            this.user = result.user;
        }
        return result;
    }

    async logout(){
        this.loading = true;
        const result = await signOutUser();
        this.loading = false;

        if(result.error){
            this.error = result.errorMessage;
        } else {
            this.resetUser();
        }
        return result;
    }

    async resetPassword(email){
        this.loading = true;
        const result = await sendPasswordReset(email);
        this.loading = false;

        if(result.error){
            this.error = result.errorMessage;
        } else {
           return result; 
        }
    }

 }