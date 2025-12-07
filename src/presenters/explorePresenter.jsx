import { useEffect, useState } from "react";
import ExploreView from "../views/exploreView.jsx";
import { model as trainingModel } from "../Model/TrainingModel.js";

const ExplorePresenter = () => {
  const [query, setQuery] = useState(
    trainingModel.searchParams?.name__search || ""
  );
  const [, forceRender] = useState(0); // trigger re-render when model promise resolves

  function triggerRenderIfCurrent(promise) {
    if (trainingModel.searchPromiseState.promise === promise) {
      forceRender((x) => x + 1);
    }
  }

  function runSearch(searchTerm = "") {
    const trimmed = (searchTerm ?? "").trim();
    setQuery(trimmed);
    trainingModel.setSearchString(trimmed);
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
    runSearch(query);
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
      results={results}
      isLoading={isLoading}
      error={error}
    />
  );
};

export default ExplorePresenter;
