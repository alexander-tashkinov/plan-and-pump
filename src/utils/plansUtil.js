import { getExerciseByID } from "../API/exerciseSource.js";
import { placeholder } from "./exploreUtils.js";

export function stripHtml(text = "") {
  return text.replace(/<[^>]+>/g, "");
}

export function getClientX(event) {
  if (event?.touches && event.touches[0]) return event.touches[0].clientX;
  return event?.clientX;
}

export function swapExercises(list = [], idx, direction) {
  const copy = Array.isArray(list) ? [...list] : [];
  const target = idx + direction;
  if (target < 0 || target >= copy.length) return copy;
  const temp = copy[idx];
  copy[idx] = copy[target];
  copy[target] = temp;
  return copy;
}

export async function fetchMissingExerciseImages(exercises = [], existingImages = {}) {
  const ids = exercises.map((ex) => ex.id || ex.exerciseId).filter(Boolean);
  const missing = ids.filter((id) => !existingImages[id]);
  if (!missing.length) return {};

  const entries = await Promise.all(
    missing.map(async (id) => {
      try {
        const data = await getExerciseByID(id);
        const url = data?.images?.[0]?.image || placeholder;
        return [id, url];
      } catch (_err) {
        return [id, placeholder];
      }
    })
  );
  return Object.fromEntries(entries);
}

export async function fetchExerciseDetails(exerciseId) {
  if (!exerciseId) return null;
  return getExerciseByID(exerciseId);
}

export function normalizeExerciseFieldValue(field, rawValue) {
  if (field === "name") return rawValue;
  if (rawValue === "") return "";
  const num = Number(rawValue);
  return Number.isNaN(num) ? "" : num;
}
