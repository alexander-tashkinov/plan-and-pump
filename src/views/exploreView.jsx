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

    return (
      english?.name ||
      exercise?.name ||
      exercise?.title ||
      "Exercise"
    );
  }

  function renderResult(exercise) {
    const imageUrl = exercise?.images?.[0]?.image;
    const name = getEnglishName(exercise);
    const placeholder =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>
          <rect width='100%' height='100%' fill='#f5f5f5' stroke='#d0d0d0'/>
          <text x='50%' y='50%' font-size='12' fill='#666' text-anchor='middle' dominant-baseline='middle'>No image</text>
        </svg>`
      );
    const displayImage = imageUrl || placeholder;

    return (
      <span
        key={exercise.id}
        className="searchResult"
        style={{
          display: "inline-block",
          textAlign: "center",
          margin: "0.5rem",
          cursor: "pointer",
        }}
      >
        <img
          src={displayImage}
          alt={name}
          height={100}
          width={100}
          style={{ objectFit: "cover", border: "1px solid #ddd" }}
        />
        <div style={{ marginTop: "0.25rem", fontWeight: "600" }}>{name}</div>
      </span>
    );
  }

  return (
    <div style={{ padding: "1rem" }}>
      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={query}
          onChange={handleQueryChange}
          placeholder="Search exercises"
          style={{ marginRight: "0.5rem", padding: "0.25rem 0.5rem" }}
        />
        <button type="submit">Search</button>
      </form>

      {isLoading && <div>Loading exercises…</div>}
      {error && <div>Error: {error}</div>}
      {!isLoading && !error && results?.length === 0 && (
        <div>No exercises found.</div>
      )}

      <div>{results && results.map(renderResult)}</div>
    </div>
  );
}
