import { observer } from "mobx-react-lite";
import ExploreView from "../views/exploreView.jsx";
import { BODY_PARTS } from "../constants/bodyParts.js";
import { placeholder,
        getEnglishName,
        getExerciseType,
        getDisplayImage,
        getDescriptionSnippet,
        keepOnlyExercisesWithPicturesCB
 } from "../utils/exploreUtils.js";
import { fetchExerciseDetails } from "../utils/plansUtil.js";
import { useRef, useState } from "react";

function mapExerciseToViewModelACB(exercise) {
  const name = getEnglishName(exercise);
  return {
    id: exercise?.id ?? exercise?.pk ?? name,
    name,
    type: getExerciseType(exercise),
    descriptionSnippet: getDescriptionSnippet(exercise),
    displayImage: getDisplayImage(exercise, placeholder),
    originalApiObject: exercise,
  };
}

const ExplorePresenter = observer(function ExploreRender(props) {
  const trainingModel = props.model.training;
  const promiseState = trainingModel.searchPromiseState || {};
  const [detailsById, setDetailsById] = useState({});
  const [detailsLoadingId, setDetailsLoadingId] = useState(null);
  const [detailModalId, setDetailModalId] = useState(null);
  const didInitSearchRef = useRef(false);

  function runSearchACB(base, filters, options = {}) {
    const { persist = true } = options;
    trainingModel.runFullSearch(base, filters);
    if (!persist) return;
    if (props?.model?.firebase?.currentUserId) {
      props.model.firebase.saveExploreUiState(trainingModel.searchParams);
    }
  }

  function onQueryChangeACB(newText) {
    trainingModel.setSearchString(newText);
  }

  function onSearchACB() {
    runSearchACB(trainingModel.searchParams?.name__search);
  }

  function onToggleFilterACB(partKey) {
    const current = trainingModel.searchParams?.filters || [];
    const next = current.includes(partKey)
      ? current.filter((key) => key !== partKey)
      : [...current, partKey];

    trainingModel.setFilters(next);
    runSearchACB(trainingModel.searchParams?.name__search, next);
  }

  // TEMPORARY: explore starts with a blank search
  if (!promiseState.promise && !promiseState.data && !promiseState.error && !didInitSearchRef.current) {
    didInitSearchRef.current = true;
    runSearchACB(
      trainingModel.searchParams?.name__search ?? "",
      trainingModel.searchParams?.filters ?? [],
      { persist: false }
    );
  }

  function onAddExerciseACB(exerciseViewModel){
    trainingModel.addExercise(exerciseViewModel.originalApiObject);
  }

  async function onShowDetailsACB(exerciseViewModel) {
    const exId = exerciseViewModel?.id;
    if (!exId) return;
    const key = String(exId);
    setDetailModalId(key);
    if (detailsById[key]) return;
    setDetailsLoadingId(key);
    try {
      const data = await fetchExerciseDetails(exId);
      setDetailsById((prev) => ({ ...prev, [key]: data }));
    } catch (_err) {
      setDetailsById((prev) => ({ ...prev, [key]: { error: "Could not load details" } }));
    } finally {
      setDetailsLoadingId(null);
    }
  }

  const rawResults = Array.isArray(promiseState.data)
    ? promiseState.data.slice(0, 20)
    : [];

  const results = rawResults
  .filter(keepOnlyExercisesWithPicturesCB) //Nu visar appen endast övningar med bilder
  .map(mapExerciseToViewModelACB);

  const isLoading =
    !!promiseState.promise && !promiseState.data && !promiseState.error;
  const error =
    promiseState.error && promiseState.error.message
      ? promiseState.error.message
      : promiseState.error || null;

  return (
    <ExploreView
      query={trainingModel.searchParams?.name__search || ""}
      onQueryChange={onQueryChangeACB}
      onSearch={onSearchACB}
      onAddExercise={onAddExerciseACB}
      bodyParts={BODY_PARTS}
      selectedFilters={trainingModel.searchParams?.filters || []}
      onToggleFilter={onToggleFilterACB}
      results={results}
      isLoading={isLoading}
      error={error}
      onShowDetails={onShowDetailsACB}
      detailsById={detailsById}
      detailsLoadingId={detailsLoadingId}
      detailModalId={detailModalId}
      onCloseDetails={() => setDetailModalId(null)}
    />
  );
});

export default ExplorePresenter;
