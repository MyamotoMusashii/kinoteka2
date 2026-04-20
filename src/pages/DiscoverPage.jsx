import { useEffect, useState } from 'react';
import { discoverMovies, getGenres } from '../api/tmdb';
import GenreChips from '../components/GenreChips';
import MovieGrid from '../components/MovieGrid';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';

const SORT_OPTIONS = [
  { value: 'popularity.desc',    label: 'По популярности' },
  { value: 'vote_average.desc',  label: 'По рейтингу (↓)' },
  { value: 'vote_average.asc',   label: 'По рейтингу (↑)' },
  { value: 'release_date.desc',  label: 'Сначала новые' },
  { value: 'release_date.asc',   label: 'Сначала старые' },
  { value: 'revenue.desc',       label: 'По кассовым сборам' },
];

export default function DiscoverPage() {
  const [genres, setGenres] = useState([]);
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState('popularity.desc');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => { getGenres().then(setGenres).catch(setError); }, []);

  useEffect(() => {
    setData(null);
    setError(null);
    discoverMovies({ genreIds: selected, sortBy: sort, page })
      .then(setData)
      .catch(setError);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selected, sort, page]);

  // При смене фильтров сбрасываем страницу в 1
  const toggleGenre = id => {
    setSelected(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]));
    setPage(1);
  };
  const clearGenres = () => { setSelected([]); setPage(1); };
  const changeSort = val => { setSort(val); setPage(1); };

  return (
    <main className="page">
      <h1 className="page__title">Обзор фильмов</h1>

      <div className="discover__controls">
        <GenreChips
          genres={genres}
          selected={selected}
          onToggle={toggleGenre}
          onClear={clearGenres}
        />
        <label className="select">
          <span>Сортировка:</span>
          <select value={sort} onChange={e => changeSort(e.target.value)}>
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="empty">Не удалось загрузить фильмы.</p>}
      {!error && (data === null ? (
        <Loader />
      ) : (
        <>
          <MovieGrid movies={data.results} />
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      ))}
    </main>
  );
}
