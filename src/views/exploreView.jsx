import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/actionCard.jsx";
import searchImg from "../assets/images/search.png";
import { SuspenseView } from "./suspenseView.jsx";

export default function ExploreView(props) {
  // unpack props with simple names for readability
  const query = props.query;
  const onQueryChange = props.onQueryChange;
  const onSearch = props.onSearch;
  const results = props.results;
  const isLoading = props.isLoading;
  const error = props.error;
  const bodyParts = props.bodyParts || [];
  const selectedFilters = props.selectedFilters || [];
  const onToggleFilter = props.onToggleFilter;
  const onAddExercise = props.onAddExercise;
  const onShowDetails = props.onShowDetails;
  const detailsById = props.detailsById || {};
  const detailsLoadingId = props.detailsLoadingId || null;
  const detailModalId = props.detailModalId || null;
  const onCloseDetails = props.onCloseDetails;

  function getDetailDescription(detail) {
    if (!detail) return "";
    if (detail.description) return detail.description;
    const translation =
      detail.translations?.find(
        (t) =>
          t?.language === 2 ||
          t?.language?.id === 2 ||
          t?.language?.short_name === "en"
      ) || detail.translations?.[0];
    return translation?.description || "";
  }

  function userSubmitACB(evt) {
    evt.preventDefault();
    if (onSearch) onSearch();
  }

  function userQueryInputACB(evt) {
    if (onQueryChange) onQueryChange(evt.target.value);
  }

  function userBodyPartClickACB(partKey) {
    if (onToggleFilter) onToggleFilter(partKey);
  }

  function userAddExerciseACB(exercise) {
    if (onAddExercise) onAddExercise(exercise);
  }

  function renderResultCB(exercise) {
    const exerciseId = String(exercise.id);
    const isLoadingDetails = detailsLoadingId === exerciseId;

    return (
      <Card
        key={exercise.id}
        className="max-w-md w-full rounded-2xl bg-black/90 text-white shadow-lg border border-neutral-800"
      >
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
          <div>
            <CardTitle className="text-xl mb-1">{exercise.name}</CardTitle>
            <CardDescription className="text-sm text-neutral-300">
              {exercise.descriptionSnippet}
            </CardDescription>
          </div>
          <CardAction className="ml-4 text-sm font-semibold text-yellow-400 whitespace-nowrap">
            {exercise.type}
          </CardAction>
        </CardHeader>

        <CardContent className="pb-4 pt-0">
          <img
            src={exercise.displayImage}
            alt={exercise.name}
            className="w-full h-64 object-cover rounded-lg bg-neutral-900"
          />
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pt-0">
          <button
            className="w-full rounded-full bg-yellow-500 text-black text-base font-semibold py-2 hover:bg-yellow-400 transition cursor-pointer"
            onClick={() => userAddExerciseACB(exercise)}
          >
            Add
          </button>
          <button
            className="w-full rounded-full bg-neutral-900 text-white text-base font-semibold py-2 border border-neutral-700 hover:bg-neutral-800 transition cursor-pointer"
            onClick={() => onShowDetails && onShowDetails(exercise)}
          >
            {isLoadingDetails ? "Loading..." : "Details"}
          </button>
        </CardFooter>
      </Card>
    );
  }

  function renderBodyPartCB(part) {
    const isActive = selectedFilters.includes(part.key);
    const baseClasses =
      "flex flex-col items-center justify-center w-20 h-20 rounded-md border text-sm font-semibold cursor-pointer transition";
    const activeClasses = isActive
      ? "bg-yellow-400 border-yellow-400 text-black"
      : "bg-white border-black text-black hover:bg-neutral-100";

    return (
      <button
        type="button"
        key={part.key}
        onClick={() => userBodyPartClickACB(part.key)}
        className={`${baseClasses} ${activeClasses}`}
      >
        <img
          src={part.image}
          alt={`${part.label} icon`}
          className="w-12 h-12 object-contain mb-1"
        />
        <span>{part.label}</span>
      </button>
    );
  }

  return (
    <div className="px-8 py-10 space-y-10">
      {/* Search bar */}
      <form onSubmit={userSubmitACB} className="flex justify-center">
        <div className="relative w-full max-w-3xl">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center text-neutral-400 pr-3 mr-1 border-r border-neutral-600">
            <img
              src={searchImg}
              alt="Search"
              className="w-5 h-5 object-contain opacity-70"
            />
          </span>
          <input
            type="text"
            value={query}
            onChange={userQueryInputACB}
            placeholder="Search exercises"
            className="
              w-full 
              rounded-xl
              bg-neutral-800/60
              text-white
              placeholder:text-neutral-400
              pl-16 pr-4 py-3
              outline-none 
              border border-neutral-700
              shadow-inner
              focus:ring-2 focus:ring-yellow-500
              focus:border-yellow-500
              transition
            "
          />
        </div>
      </form>

      {/* check boxes */}
      <div className="flex flex-wrap gap-3 justify-center">
        {bodyParts && bodyParts.map(renderBodyPartCB)}
      </div>

      {isLoading || error ? (
        <SuspenseView promise={isLoading} error={error} /> // ligger här inne i viewn istället för inne i presenter för bättre UX
                                                           // då filter och sökningen är kvar medan laddningsindikatorn visas
      ) : null}                                           
      {!isLoading && !error && results?.length === 0 && (
        <div>No exercises found.</div>
      )}

      {/* search result*/}
      <div className="flex justify-center mt-24">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 max-w-6xl w-full place-items-center">
          {results && results.map(renderResultCB)}
        </div>
      </div>

      {detailModalId ? (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center px-4 py-8 z-50"
          onClick={onCloseDetails}
        >
          <div
            className="w-full max-w-lg bg-neutral-900 text-white rounded-2xl border border-neutral-800 shadow-2xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-neutral-300 hover:text-white cursor-pointer"
              onClick={onCloseDetails}
              aria-label="Close details"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-4 text-center">Exercise details</h2>

            {detailsLoadingId === detailModalId ? (
              <SuspenseView promise={true} />
            ) : null}

            {detailsLoadingId !== detailModalId && detailModalId && detailsById[detailModalId] && !detailsById[detailModalId].error && (
              <div className="space-y-3 text-sm leading-relaxed">
                <div>
                  <span className="font-semibold">Muscles: </span>
                  {detailsById[detailModalId].muscles?.map?.((m) => m.name).join(", ") || "N/A"}
                </div>
                <div className="text-neutral-200 whitespace-pre-wrap">
                  {getDetailDescription(detailsById[detailModalId])
                    ? getDetailDescription(detailsById[detailModalId]).replace(/<[^>]+>/g, "")
                    : "No description available."}
                </div>
              </div>
            )}

            {detailsLoadingId !== detailModalId && detailModalId && detailsById[detailModalId] && detailsById[detailModalId].error && (
              <div className="text-center">
                <SuspenseView error={detailsById[detailModalId].error} />
              </div>
            )}

            {!detailsLoadingId && detailModalId && !detailsById[detailModalId] && (
              <div className="text-center">
                <SuspenseView noDataText="No details loaded." />
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
