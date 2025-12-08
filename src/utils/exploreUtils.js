//exploreUtils.js

const placeholderSvg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260'>" +
  "<rect width='100%' height='100%' fill='#111111'/>" +
  "<text x='50%' y='50%' font-size='20' fill='#666' text-anchor='middle' dominant-baseline='middle'>No image</text>" +
  "</svg>";
export const placeholder = `data:image/svg+xml;utf8,${placeholderSvg}`;

export function buildCombinedQuery(base, filters = []) {
  return [base, ...filters].filter(Boolean).join(" ").trim();
}

export function getEnglishName(exercise) {
  const english =
    exercise?.translations?.find(
      (t) =>
        t?.language?.short_name === "en" ||
        t?.language?.code === "en" ||
        t?.language?.id === 2 ||
        t?.language === 2
    ) || exercise?.translations?.find((t) => t?.name);

  return english?.name || exercise?.name || exercise?.title || "Exercise";
}

export function getExerciseType(exercise) {
  return (
    exercise?.category?.name ||
    exercise?.category ||
    exercise?.exercise_base?.category?.name ||
    "Exercise"
  );
}

/**
 * callback för .filter() för att endast behålla övningar med bild
 * @param {*} exercise 
 * @returns 
 */
export function keepOnlyExercisesWithPicturesCB(exercise){
    return Array.isArray(exercise.images) &&
    exercise.images.length > 0 &&
    typeof exercise.images[0].image === "string" &&
    exercise.images[0].image.trim() !== "";
}

export function getDisplayImage(exercise, fallback) {
  const imageUrl = exercise?.images?.[0]?.image;
  return imageUrl || fallback;
}


export function getDescriptionSnippet(exercise) {
  const fullDescription =
    exercise?.description ||
    "This exercise is good for your muscles and easy to do anywhere.";
  return fullDescription.length > 100
    ? fullDescription.slice(0, 100) + "."
    : fullDescription;
}