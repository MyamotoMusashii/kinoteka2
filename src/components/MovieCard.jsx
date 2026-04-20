import { Link } from 'react-router-dom';
import { imgUrl } from '../api/tmdb';
import { getRatingColor } from '../utils/getRatingColor';

export default function MovieCard({ movie }) {
  const year = movie.release_date?.slice(0, 4) || '—';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const colorClass = `rating rating--${getRatingColor(movie.vote_average)}`;

  return (
    <Link to={`/movie/${movie.id}`} className="card">
      <div className="card__poster">
        <img src={imgUrl(movie.poster_path)} alt={movie.title} loading="lazy" />
        {rating && <span className={colorClass}>{rating}</span>}
      </div>
      <h3 className="card__title" title={movie.title}>{movie.title}</h3>
      <p className="card__year">{year}</p>
    </Link>
  );
}
