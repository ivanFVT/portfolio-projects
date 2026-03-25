import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  if (movies.length === 0)
    return <p className="text-gray-400 text-center mt-6">No hay películas para mostrar.</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
