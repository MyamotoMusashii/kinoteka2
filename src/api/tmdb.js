import axios from 'axios';

// === ВСТАВЬТЕ API-КЛЮЧ в файл .env: VITE_TMDB_API_KEY=your_key_here ===
// Получить бесплатный ключ: https://www.themoviedb.org/settings/api
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p';

const api = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY, language: 'ru-RU' },
});

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="%23262626"/><text x="50%" y="50%" text-anchor="middle" fill="%23555" font-family="Arial" font-size="16">Нет постера</text></svg>';

export const imgUrl = (path, size = 'w500') =>
  path ? `${IMG_BASE}/${size}${path}` : PLACEHOLDER;

// Подборки для главной страницы
export const getPopular = (page = 1) =>
  api.get('/movie/popular', { params: { page } }).then(r => r.data.results);

export const getTopRated = (page = 1) =>
  api.get('/movie/top_rated', { params: { page } }).then(r => r.data.results);

export const getNowPlaying = (page = 1) =>
  api.get('/movie/now_playing', { params: { page } }).then(r => r.data.results);

// Для пагинированных эндпоинтов возвращаем { results, page, totalPages, totalResults }.
// TMDB ограничивает page <= 500 — это учитывается в компоненте Pagination.
const paged = r => ({
  results: r.data.results,
  page: r.data.page,
  totalPages: r.data.total_pages,
  totalResults: r.data.total_results,
});

// Поиск по названию
export const searchMovies = (query, page = 1) =>
  api
    .get('/search/movie', { params: { query, page, include_adult: false } })
    .then(paged);

// Список жанров для фильтров на странице /discover
export const getGenres = () =>
  api.get('/genre/movie/list').then(r => r.data.genres);

// Обзор с фильтром по жанрам и сортировкой
export const discoverMovies = ({
  genreIds = [],
  sortBy = 'popularity.desc',
  page = 1,
} = {}) =>
  api
    .get('/discover/movie', {
      params: {
        page,
        sort_by: sortBy,
        include_adult: false,
        'vote_count.gte': 50, // отсекаем фильмы с недостоверным рейтингом
        ...(genreIds.length && { with_genres: genreIds.join(',') }),
      },
    })
    .then(paged);

// Детали фильма + режиссер + похожие + видео через append_to_response
export const getMovieDetails = id =>
  api
    .get(`/movie/${id}`, {
      params: { append_to_response: 'credits,similar,videos' },
    })
    .then(r => {
      const director = r.data.credits.crew.find(p => p.job === 'Director');
      // Ищем официальный трейлер сначала на русском, потом на любом языке
      const videosRu = r.data.videos.results;
      const trailer =
        videosRu.find(v => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
        videosRu.find(v => v.site === 'YouTube' && v.type === 'Trailer') ||
        videosRu.find(v => v.site === 'YouTube');
      return {
        ...r.data,
        director,
        similar: r.data.similar.results,
        trailerKey: trailer?.key || null,
      };
    });

// Запасной запрос трейлеров на английском (часто там больше видео)
export const getMovieVideosEn = id =>
  api
    .get(`/movie/${id}/videos`, { params: { language: 'en-US' } })
    .then(r => {
      const v = r.data.results;
      const t =
        v.find(x => x.site === 'YouTube' && x.type === 'Trailer' && x.official) ||
        v.find(x => x.site === 'YouTube' && x.type === 'Trailer') ||
        v.find(x => x.site === 'YouTube');
      return t?.key || null;
    });
