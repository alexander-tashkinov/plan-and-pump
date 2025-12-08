import { observer } from "mobx-react-lite";
import ExploreView from "../views/exploreView.jsx";
import { reactiveModel } from "../mobxReactiveModel.js";
import { BODY_PARTS } from "../constants/bodyParts.js";
import { placeholder,
        buildCombinedQuery,
        getEnglishName,
        getExerciseType,
        getDisplayImage,
        getDescriptionSnippet
 } from "../utils/exploreUtils.js";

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
