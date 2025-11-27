//exerciseSource.js

//Tanken är att låta användaren antingen söka specifikt efter en övning mha textsök
//eller filtrera på t.ex primär muskelgrupp och få en lista på övningar som matchar


import { API_URL, API_KEY } from './apiConfig.js';

/**
 * Returns an array of exercises based on searchParams
 * @param {*} searchParams will probably use "muscles" and "limit" 
 * to return x no of exercises filtered on mainly trained muscles.
 * eg: {muscles: integer corresponding to "biceps", limit:  10}
 * will return an array of 10 curl variations
 * 
 * https://wger.de/api/v2/schema/redoc#tag/exercise/operation/exercise_list
 * 
 * or: https://wger.de/api/v2/schema/redoc#tag/exerciseinfo need to check which one
 */
export function searchExercises(searchParams) {
    const params = new URLSearchParams(searchParams);
    const endpoint = "/api/v2/exercise";
    const url = API_URL + endpoint + "?" + params.toString();
}

 /**
  * A string based search for exercises
  * @param {*} searchParams 
  */
export function(searchParams){
    const params = new URLSearchParams(searchParams);

}