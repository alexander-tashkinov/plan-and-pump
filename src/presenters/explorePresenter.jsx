import { useEffect, useState } from "react";
import ExploreView from "../views/exploreView.jsx";
import { model as trainingModel } from "../Model/TrainingModel.js";

const ExplorePresenter = () => {
  const [query, setQuery] = useState(
    trainingModel.searchParams?.name__search || ""
  );
  const [selectedFilters, setSelectedFilters] = useState([]);
  const quickFilters = [
    "arms",
    "chest",
    "back",
    "legs",
    "shoulders",
    "abs",
    "glutes",
  ];
  const [, forceRender] = useState(0); // trigger re-render when model promise resolves

  function triggerRenderIfCurrent(promise) {
    if (trainingModel.searchPromiseState.promise === promise) {
      forceRender((x) => x + 1);
    }
  }

  function buildCombinedQuery(base, filters = selectedFilters) {
    return [base, ...filters].filter(Boolean).join(" ").trim();
  }

  function toggleFilter(word) {
    setSelectedFilters((prev) => {
      const next = prev.includes(word)
        ? prev.filter((w) => w !== word)
        : [...prev, word];
      const combined = buildCombinedQuery(query, next);
      runSearch(combined, { skipSetQuery: true, filtersOverride: next });
      return next;
    });
  }

  function runSearch(searchTerm = "", options = {}) {
    const filters = options.filtersOverride ?? selectedFilters;
    const base = (searchTerm ?? "").trim();
    if (!options.skipSetQuery) {
      setQuery(base);
    }
    const combinedQuery = buildCombinedQuery(base, filters);
    trainingModel.setSearchString(combinedQuery);
    const params = { ...trainingModel.searchParams, limit: 20 };

    trainingModel.doSearch(params);
    const pending = trainingModel.searchPromiseState.promise;

    if (!pending) {
      forceRender((x) => x + 1);
      return;
    }

    pending.then(
      () => triggerRenderIfCurrent(pending),
      () => triggerRenderIfCurrent(pending)
    );
  }

  useEffect(() => {
    runSearch(query, { skipSetQuery: true });
  }, []);

  const promiseState = trainingModel.searchPromiseState || {};
  const results = Array.isArray(promiseState.data)
    ? promiseState.data.slice(0, 20)
    : [];
  const isLoading =
    !!promiseState.promise && !promiseState.data && !promiseState.error;
  const error =
    promiseState.error && promiseState.error.message
      ? promiseState.error.message
      : promiseState.error || null;

  return (
    <ExploreView
      query={query}
      onQueryChange={setQuery}
      onSearch={() => runSearch(query)}
      filterOptions={quickFilters}
      selectedFilters={selectedFilters}
      onToggleFilter={toggleFilter}
      results={results}
      isLoading={isLoading}
      error={error}
    />
  );
};

export default ExplorePresenter;
