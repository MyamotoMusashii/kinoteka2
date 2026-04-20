import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMovieDetails, getMovieVideosEn, imgUrl } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../hooks/useLibrary';
import { getRatingColor } from '../utils/getRatingColor';
import { STATUSES } from '../constants/statuses';
import MovieGrid from '../components/MovieGrid';
import Loader from '../components/Loader';
import TrailerPlayer from '../components/TrailerPlayer';
import StatusPicker from '../components/StatusPicker';
import UserRating from '../components/UserRating';
import Comments from '../components/Comments';

export default function MoviePage() {
  const { id } = useParams();
  const movieId = Number(id);
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  const { getItem, setStatus, setUserRating, removeItem } = useLibrary();
  const libItem = getItem(movieId);
  const currentStatus = libItem?.status || null;
  const currentRating = libItem?.userRating ?? null;
  const statusMeta = currentStatus ? STATUSES[currentStatus] : null;

  useEffect(() => {
    setMovie(null);
    setTrailerKey(null);
    setShowTrailer(false);
    window.scrollTo(0, 0);

    getMovieDetails(id).then(async data => {
      setMovie(data);
      if (data.trailerKey) {
        setTrailerKey(data.trailerKey);
      } else {
        const en = await getMovieVideosEn(id);
        setTrailerKey(en);
      }
    });
  }, [id]);

  if (!movie) return <Loader />;

  const year = movie.release_date?.slice(0, 4);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const ratingClass = `movie__rating movie__rating--${getRatingColor(movie.vote_average)}`;

  return (
    <main className="movie">
      <div
        className="movie__backdrop"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url(${imgUrl(movie.backdrop_path, 'original')})`
            : 'none',
        }}
      />
      <div className="movie__body">
        <img
          className="movie__poster"
          src={imgUrl(movie.poster_path, 'w500')}
          alt={movie.title}
        />
        <div className="movie__info">
          <h1 className="movie__title">
            {movie.title} {year && <span>({year})</span>}
          </h1>
          {movie.original_title !== movie.title && (
            <p className="movie__original">{movie.original_title}</p>
          )}
          <div className="movie__meta">
            {rating && <span className={ratingClass}>{rating}</span>}
            <span className="movie__genres">
              {movie.genres.map(g => g.name).join(' • ')}
            </span>
            {statusMeta && (
              <span
                className="movie__status-badge"
                style={{ background: statusMeta.color }}
              >
                {statusMeta.label}
              </span>
            )}
          </div>
          <dl className="movie__facts">
            <div>
              <dt>Режиссер</dt>
              <dd>{movie.director?.name || '—'}</dd>
            </div>
            <div>
              <dt>Длительность</dt>
              <dd>{movie.runtime ? `${movie.runtime} мин.` : '—'}</dd>
            </div>
            <div>
              <dt>Страна</dt>
              <dd>{movie.production_countries.map(c => c.name).join(', ') || '—'}</dd>
            </div>
          </dl>
          <p className="movie__overview">
            {movie.overview || 'Описание отсутствует.'}
          </p>

          <div className="movie__actions">
            {trailerKey && (
              <button className="btn btn--play" onClick={() => setShowTrailer(true)}>
                ▶ Смотреть трейлер
              </button>
            )}
          </div>

          <div className="movie__library">
            {user ? (
              <>
                <StatusPicker
                  current={currentStatus}
                  onChange={status => setStatus(movie, status)}
                  onRemove={() => removeItem(movie.id)}
                />
                <UserRating
                  value={currentRating}
                  onChange={r => setUserRating(movie, r)}
                />
              </>
            ) : (
              <p className="movie__login-hint">
                <Link to="/login">Войдите</Link>, чтобы добавить в библиотеку и поставить оценку.
              </p>
            )}
          </div>
        </div>
      </div>

      {movie.similar.length > 0 && (
        <section className="movie__similar">
          <h2>Похожие фильмы</h2>
          <MovieGrid movies={movie.similar.slice(0, 12)} />
        </section>
      )}

      <div className="movie__comments">
        <Comments movieId={movieId} />
      </div>

      {showTrailer && (
        <TrailerPlayer videoKey={trailerKey} onClose={() => setShowTrailer(false)} />
      )}
    </main>
  );
}
