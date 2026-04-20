import MovieCard from './MovieCard';

export default function MovieGrid({ movies, empty = 'Ничего не найдено' }) {
  if (!movies?.length) return <p className="empty">{empty}</p>;
  return (
    <div className="grid">
      {movies.map(m => <MovieCard key={m.id} movie={m} />)}
    </div>
  );
}
