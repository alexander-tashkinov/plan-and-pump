import { observer } from "mobx-react-lite";
import ExploreView from "../views/exploreView.jsx";
import { reactiveModel } from "../mobxReactiveModel.js";
import { BODY_PARTS } from "../constants/bodyParts.js";

const placeholderSvg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260'>" +
  "<rect width='100%' height='100%' fill='#111111'/>" +
  "<text x='50%' y='50%' font-size='20' fill='#666' text-anchor='middle' dominant-baseline='middle'>No image</text>" +
  "</svg>";
const placeholder = `data:image/svg+xml;utf8,${placeholderSvg}`;

// TEMPORARY: drop this in util, pure search string builder
function buildCombinedQuery(base, filters = []) {
  return [base, ...filters].filter(Boolean).join(" ").trim();
}

// TEMPORARY: name lookup helper should live in util
function getEnglishName(exercise) {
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

// TEMPORARY: type/category extraction belongs in util
function getExerciseType(exercise) {
  return (
    exercise?.category?.name ||
    exercise?.category ||
    exercise?.exercise_base?.category?.name ||
    "Exercise"
  );
}

// TEMPORARY: image selection with placeholder fallback should be util
function getDisplayImage(exercise, fallback) {
  const imageUrl = exercise?.images?.[0]?.image;
  return imageUrl || fallback;
}

// TEMPORARY: condensed description builder fits a util
function getDescriptionSnippet(exercise) {
  const fullDescription =
    exercise?.description ||
    "This exercise is good for your muscles and easy to do anywhere.";
  return fullDescription.length > 100
    ? fullDescription.slice(0, 100) + "."
    : fullDescription;
}

function mapExerciseToViewModelACB(exercise) {
  const name = getEnglishName(exercise); //Should be in utils
  return {
    id: exercise?.id ?? exercise?.pk ?? name,
    name,
    type: getExerciseType(exercise),
    descriptionSnippet: getDescriptionSnippet(exercise),
    displayImage: getDisplayImage(exercise, placeholder),
  };
}

const ExplorePresenter = observer(function ExploreRender(props) {
  const model = props?.model ?? reactiveModel;
  const promiseState = model.searchPromiseState || {};

  function runSearchACB(base, filters) {
    // TEMPORARY: this search trigger/param assembly should sit in the model 
    const searchText = base ?? model.searchParams?.name__search ?? "";
    const activeFilters = filters ?? model.searchParams?.filters ?? [];
    const combinedQuery = buildCombinedQuery(searchText, activeFilters);

    model.setSearchString(searchText);
    model.searchParams.filters = activeFilters;
    model.doSearch({
      ...model.searchParams,
      name__search: combinedQuery,
      limit: 20,
    });
  }

  function onQueryChangeACB(newText) {
    model.setSearchString(newText);
  }

  function onSearchACB() {
    runSearchACB(model.searchParams?.name__search);
  }

  function onToggleFilterACB(partKey) {
    const current = model.searchParams?.filters || [];
    const next = current.includes(partKey)
      ? current.filter((key) => key !== partKey)
      : [...current, partKey];

    model.searchParams.filters = next;
    runSearchACB(model.searchParams?.name__search, next);
  }

  // TEMPORARY: explore starts with a blank search
  if (!promiseState.promise && !promiseState.data && !promiseState.error) {
    runSearchACB("");
  }

  const rawResults = Array.isArray(promiseState.data)
    ? promiseState.data.slice(0, 20)
    : [];

  const results = rawResults.map(mapExerciseToViewModelACB);

  const isLoading =
    !!promiseState.promise && !promiseState.data && !promiseState.error;
  const error =
    promiseState.error && promiseState.error.message
      ? promiseState.error.message
      : promiseState.error || null;

  return (
    <ExploreView
      query={model.searchParams?.name__search || ""}
      onQueryChange={onQueryChangeACB}
      onSearch={onSearchACB}
      bodyParts={BODY_PARTS}
      selectedFilters={model.searchParams?.filters || []}
      onToggleFilter={onToggleFilterACB}
      results={results}
      isLoading={isLoading}
      error={error}
    />
  );
});

export default ExplorePresenter;
