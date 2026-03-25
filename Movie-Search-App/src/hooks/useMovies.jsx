import { useState, useEffect } from "react";

export function useMovies(initialQuery = "batman") {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;

    const fetchMovies = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=4a3b711b&s=${encodeURIComponent(query)}`
        );
        const data = await res.json();

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error || "No se encontraron resultados.");
        }
      } catch (err) {
        setError("Error al conectar con la API.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  return { movies, loading, error, setQuery };
}
