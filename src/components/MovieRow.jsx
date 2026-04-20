import MovieCard from './MovieCard';

export default function MovieRow({ title, movies }) {
  if (!movies?.length) return null;
  return (
    <section className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__scroll">
        {movies.map(m => <MovieCard key={m.id} movie={m} />)}
      </div>
    </section>
  );
}
