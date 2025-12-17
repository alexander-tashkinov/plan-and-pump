//resolvePromise.js
import { action } from "mobx";


/**
 * Updates promiseState with the state of a promise
 * @param {*} prms A promise (or null)
 * @param {*} promiseState The state of the promise, an object containing the promise, data and error information
 */
export const resolvePromise = action(function resolvePromise(prms, promiseState){
    if(!prms){
        promiseState.promise = null;
        promiseState.data = null;
        promiseState.error = null;
        return;
    }
    
    //Store promise in the state object, remove previous data/error
    promiseState.promise = prms;
    promiseState.data = null;
    promiseState.error = null;

    function dataACB(response){
        if(promiseState.promise != prms){return;} //race-condition
        promiseState.data = response;
    }

    function errorACB(response){
        if(promiseState.promise != prms){return;} 
        promiseState.error = response;
    }

    prms.then(action(dataACB)).catch(action(errorACB));

}
);