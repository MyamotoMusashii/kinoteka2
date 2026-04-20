import { useEffect, useState } from 'react';
import { getNowPlaying, getPopular, getTopRated } from '../api/tmdb';
import MovieRow from '../components/MovieRow';
import Loader from '../components/Loader';

export default function HomePage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getPopular(), getTopRated(), getNowPlaying()])
      .then(([popular, top, now]) => setData({ popular, top, now }))
      .catch(e => setError(e));
  }, []);

  if (error) {
    return (
      <main className="home">
        <p className="empty">
          Не удалось загрузить фильмы. Проверьте API-ключ в файле .env.
        </p>
      </main>
    );
  }

  if (!data) return <Loader />;

  return (
    <main className="home">
      <MovieRow title="Популярное сейчас" movies={data.popular} />
      <MovieRow title="Топ-250" movies={data.top} />
      <MovieRow title="Новинки" movies={data.now} />
    </main>
  );
}
