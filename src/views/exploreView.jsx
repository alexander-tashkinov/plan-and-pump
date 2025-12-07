import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/actionCard.jsx";

export default function ExploreView({
  query,
  onQueryChange,
  onSearch,
  results,
  isLoading,
  error,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch && onSearch();
  }

  function handleQueryChange(event) {
    onQueryChange && onQueryChange(event.target.value);
  }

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

  function getExerciseType(exercise) {
    return (
      exercise?.category?.name ||
      exercise?.category ||
      exercise?.exercise_base?.category?.name ||
      "Exercise"
    );
  }

  // Body-part filter buttons (icons are just placeholders; you can swap them for real images)
  const bodyParts = [
    { key: "arms", label: "Arms", icon: "💪" },
    { key: "chest", label: "Chest", icon: "🧥" },
    { key: "back", label: "Back", icon: "🧍" },
    { key: "legs", label: "Legs", icon: "🦵" },
    { key: "shoulders", label: "Shoulders", icon: "🤸" },
    { key: "abs", label: "Abs", icon: "🧱" },
    { key: "glutes", label: "Glutes", icon: "🩳" },
  ];

  function handleBodyPartClick(partKey) {
    // Set the search query to the body-part keyword
    const newQuery = partKey.charAt(0).toUpperCase() + partKey.slice(1);
    onQueryChange && onQueryChange(newQuery);
    // User can hit Enter to search, or you can auto-trigger:
    // onSearch && onSearch();
  }

  function renderResult(exercise) {
    const imageUrl = exercise?.images?.[0]?.image;
    const name = getEnglishName(exercise);
    const type = getExerciseType(exercise);

    const placeholder =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260'>
          <rect width='100%' height='100%' fill='#111111'/>
          <text x='50%' y='50%' font-size='20' fill='#666' text-anchor='middle' dominant-baseline='middle'>No image</text>
        </svg>`
      );

    const displayImage = imageUrl || placeholder;

    const fullDescription =
      exercise?.description ||
      "This exercise is good for your muscles and easy to do anywhere.";

    const descriptionSnippet =
      fullDescription.length > 100
        ? fullDescription.slice(0, 100) + "."
        : fullDescription;

    return (
      <Card
        key={exercise.id}
        className="max-w-md w-full rounded-2xl bg-black/90 text-white shadow-lg border border-neutral-800"
      >
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
          <div>
            <CardTitle className="text-xl mb-1">{name}</CardTitle>
            <CardDescription className="text-xs text-neutral-300">
              {descriptionSnippet}
            </CardDescription>
          </div>
          <CardAction className="ml-4 text-xs font-semibold text-yellow-400 whitespace-nowrap">
            {type}
          </CardAction>
        </CardHeader>

        <CardContent className="pb-4 pt-0">
          <img
            src={displayImage}
            alt={name}
            className="w-full h-64 object-cover rounded-lg bg-neutral-900"
          />
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pt-0">
          <button className="w-full rounded-full bg-yellow-500 text-black text-sm font-semibold py-2 hover:bg-yellow-400 transition cursor-pointer">
            Add
          </button>
          <button className="w-full rounded-full bg-neutral-900 text-white text-sm font-semibold py-2 border border-neutral-700 hover:bg-neutral-800 transition cursor-pointer">
            Details
          </button>
        </CardFooter>
      </Card>
    );
  }

  const lowerQuery = (query || "").toLowerCase();

  return (
    <div className="px-8 py-10 space-y-6">
      {/* Search bar */}
      <form onSubmit={handleSubmit} className="flex justify-center">
        <div className="relative w-full max-w-3xl">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={handleQueryChange}
            placeholder="Search exercises"
            className="w-full rounded-xl bg-neutral-700/80 text-white placeholder:text-neutral-400 pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>
      </form>

      {/* Body-part filter buttons */}
      <div className="flex flex-wrap gap-3 justify-center">
        {bodyParts.map((part) => {
          const isActive = lowerQuery.includes(part.key);
          const baseClasses =
            "flex flex-col items-center justify-center w-20 h-20 rounded-md border text-xs font-semibold cursor-pointer transition";
          const activeClasses = isActive
            ? "bg-yellow-400 border-yellow-400 text-black"
            : "bg-white border-black text-black hover:bg-neutral-100";
          return (
            <button
              type="button"
              key={part.key}
              onClick={() => handleBodyPartClick(part.key)}
              className={`${baseClasses} ${activeClasses}`}
            >
              <span className="text-2xl mb-1">{part.icon}</span>
              <span>{part.label}</span>
            </button>
          );
        })}
      </div>

      {isLoading && <div>Loading exercises.</div>}
      {error && <div>Error: {error}</div>}
      {!isLoading && !error && results?.length === 0 && (
        <div>No exercises found.</div>
      )}

      <div className="grid gap-4 place-items-center md:grid-cols-2 lg:grid-cols-3">
        {results && results.map(renderResult)}
      </div>
    </div>
  );
}
