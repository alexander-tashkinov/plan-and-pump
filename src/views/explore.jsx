import React, { useEffect, useState } from "react";
import { searchExercises } from "../API/exerciseSource.js";

export default function Explore() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    searchExercises({ limit: 10 })
      .then((data) => {
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        setResults(shuffled.slice(0, 10));
      })
      .catch((err) => setError(err.message || "Failed to load exercises"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Explore Exercises</h2>

      {loading && <p>Loading exercises…</p>}
      {error && <p role="alert">Error: {error}</p>}

      {!loading && !error && (
        <ul>
          {results.map((exercise) => (
            <li key={exercise.id}>
              {
                `Exercise ${exercise.id}`}
            </li>
          ))}
        </ul>
      )}
    </div>
	);
}
