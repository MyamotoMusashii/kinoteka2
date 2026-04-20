import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../api/tmdb';
import MovieGrid from '../components/MovieGrid';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const page = Number(params.get('page')) || 1;
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!query) return;
    setData(null);
    searchMovies(query, page).then(setData);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query, page]);

  const goToPage = p => {
    setParams({ q: query, page: String(p) });
  };

  if (!query) return <p className="empty">Введите запрос в поисковую строку</p>;
  if (data === null) return <Loader />;

  return (
    <main className="page">
      <h1 className="page__title">
        Поиск: <span>«{query}»</span>
        {data.totalResults > 0 && (
          <small className="page__count"> — найдено {data.totalResults}</small>
        )}
      </h1>
      <MovieGrid
        movies={data.results}
        empty={`По запросу «${query}» ничего не найдено`}
      />
      <Pagination page={data.page} totalPages={data.totalPages} onChange={goToPage} />
    </main>
  );
}
