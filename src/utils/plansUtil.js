import { getExerciseByID } from "../API/exerciseSource.js";

export async function fetchExerciseDetails(exerciseId) {
  if (!exerciseId) return null;
  return getExerciseByID(exerciseId);
}
