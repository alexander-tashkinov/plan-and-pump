//exerciseSource.js

//Tanken är att låta användaren antingen söka specifikt efter en övning mha textsök
//eller filtrera på t.ex primär muskelgrupp och få en lista på övningar som matchar
//Returnerade övningar beskrivs i: https://wger.de/api/v2/schema/redoc#tag/exerciseinfo/operation/exerciseinfo_retrieve
//Övningarna har info om:
// unikt ID,
// primärt/sekundärt tränade muskler,
// utrustning, 
// array of images,
// kategori.



import { API_URL, API_KEY } from './apiConfig.js';

/**
 * @author marcwes
 * https://wger.de/api/v2/schema/redoc#tag/exerciseinfo/operation/exerciseinfo_list
 * Fetches a list of all matching exercises from the wger API
 * @param {*} searchParams: {
 *          category: integer,
 *          muscles: array of integers,
 *          limit: integer,
 *          ordering: string,
 *          name__search: string,}
 * @returns A promise that resolves to an array of exercise objects
 * 
 * KOMMENTAR: testat i DevTools, verkar fungera
 */
export function searchExercises(searchParams) {
    const params = new URLSearchParams(searchParams).toString();
    const endpoint = "/api/v2/exerciseinfo/";
    const url = API_URL + endpoint + "?" + params;

    function jsonACB(response) {
        if (!response.ok) {
            throw new Error(response.statusText);
        }
        return response.json();
    }

    function returnExercisesACB(result) {
        return result.results;
    }

    return fetch(url, {headers: 
        { "Authorization": API_KEY }}).then(jsonACB).then(returnExercisesACB);

}

/**
 * @author marcwes
 * Retrieves a specific exercise by its ID from the wger API
 * @param {*} exerciseID 
 * @returns A promise that resolves to an exercise object
 * https://wger.de/api/v2/exerciseinfo/57/ : example of response
 */
export function getExerciseByID(exerciseID){
    const endpoint = "/api/v2/exerciseinfo/";
    const url = API_URL + endpoint + exerciseID + "/";

    function jsonACB(response) {
        if (!response.ok) {
            throw new Error(response.statusText);
        }
        return response.json();
    }
    return fetch(url, {headers: 
        { "Authorization": API_KEY }}).then(jsonACB);
}

/**
 * @author marcwes
 * Gets the first image URL of an exercise, if available
 * @param {*} exercise Ett
 * @returns The URL of the first image or undefined if no images are available
 */
export function getExerciseImage(exercise){
    if(exercise.images && exercise.images.length > 0){
        return exercise.images[0].image;
    }
    return null; // TODO: returnera en placeholder bild istället
}