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

export default function ExploreView(props) {
  const {
    query,
    onQueryChange,
    onSearch,
    results,
    isLoading,
    error,
    bodyParts = [],
    selectedFilters = [],
    onToggleFilter,
    onAddExercise,
  } = props;

  function userSubmitACB(evt) {
    evt.preventDefault();
    const func = onSearch;
    func && func();
  }

  function userQueryInputACB(evt) {
    const func = onQueryChange;
    func && func(evt.target.value);
  }

  function userBodyPartClickACB(partKey) {
    const func = onToggleFilter;
    func && func(partKey);
  }

  function userAddExerciseACB(exercise){
    const func = onAddExercise;
    func && func(exercise);
  }

  function renderResultCB(exercise) {
    return (
      <Card
        key={exercise.id}
        className="max-w-md w-full rounded-2xl bg-black/90 text-white shadow-lg border border-neutral-800"
      >
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
          <div>
            <CardTitle className="text-xl mb-1">{exercise.name}</CardTitle>
            <CardDescription className="text-xs text-neutral-300">
              {exercise.descriptionSnippet}
            </CardDescription>
          </div>
          <CardAction className="ml-4 text-xs font-semibold text-yellow-400 whitespace-nowrap">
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
          <button className="w-full rounded-full bg-yellow-500 text-black text-sm font-semibold py-2 hover:bg-yellow-400 transition cursor-pointer"
          onClick={() => userAddExerciseACB(exercise)}>
            Add
          </button>
          <button className="w-full rounded-full bg-neutral-900 text-white text-sm font-semibold py-2 border border-neutral-700 hover:bg-neutral-800 transition cursor-pointer">
            Details
          </button>
        </CardFooter>
      </Card>
    );
  }

  function renderBodyPartCB(part) {
    const isActive = selectedFilters.includes(part.key);
    const baseClasses =
      "flex flex-col items-center justify-center w-20 h-20 rounded-md border text-xs font-semibold cursor-pointer transition";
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

      {isLoading && <div>Loading exercises.</div>}
      {error && <div>Error: {error}</div>}
      {!isLoading && !error && results?.length === 0 && (
        <div>No exercises found.</div>
      )}

      {/* search result*/}
      <div className="flex justify-center mt-24">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 max-w-6xl w-full place-items-center">
          {results && results.map(renderResultCB)}
        </div>
      </div>
    </div>
  );
}
