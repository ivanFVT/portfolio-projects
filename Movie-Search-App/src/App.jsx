import { useState } from "react";
import { useMovies } from "./hooks/useMovies";
import MovieList from "./components/MovieList";

export default function App() {
  const { movies, loading, error, setQuery } = useMovies();
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(inputValue);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-400 mb-8">
          🎬 Buscador de Películas
        </h1>

        <form onSubmit={handleSubmit} className="flex justify-center gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Buscar película..."
            className="w-full max-w-md px-4 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg font-semibold"
          >
            Buscar
          </button>
        </form>

        {loading && <p className="text-center text-gray-400">Cargando...</p>}
        {error && <p className="text-center text-red-400">{error}</p>}

        {!loading && !error && <MovieList movies={movies} />}
      </div>
    </div>
  );
}
