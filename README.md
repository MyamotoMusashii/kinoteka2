# Кинопоиск MVP

Упрощенный клон Кинопоиска в темной теме на React + Vite + TMDB API.

## Возможности

- Главная: подборки «Популярное сейчас», «Топ-250», «Новинки» (горизонтальные слайдеры).
- Карточка фильма: постер, название, год, рейтинг с цветовой индикацией (зеленый ≥ 7, серый 5–7, красный < 5).
- Умный поиск в шапке с автоподсказками (debounce 350 мс).
- Страница фильма: фон, постер, жанры, режиссер, длительность, описание, похожие.
- «Буду смотреть» — избранное в LocalStorage.

## Стек

- **Frontend:** React 18, React Router v6, Vite, Axios, чистый CSS (CSS-переменные).
- **Данные:** [TMDB API](https://www.themoviedb.org/documentation/api).

## Запуск

1. Получите бесплатный API-ключ на https://www.themoviedb.org/settings/api
2. Скопируйте `.env.example` в `.env` и вставьте ключ:
   ```
   VITE_TMDB_API_KEY=ваш_ключ
   ```
3. Установите зависимости и запустите dev-сервер:
   ```bash
   npm install
   npm run dev
   ```
4. Откройте http://localhost:5173

## Структура

```
src/
├── api/tmdb.js           # Сервис запросов к TMDB
├── components/           # Переиспользуемые UI
├── pages/                # Страницы роутинга
├── hooks/                # useFavorites (LocalStorage), useDebounce
├── utils/                # getRatingColor
└── styles/               # variables.css, global.css
```

## Где вставить API-ключ

Файл `.env` в корне проекта. Ключ читается в [src/api/tmdb.js](src/api/tmdb.js) через `import.meta.env.VITE_TMDB_API_KEY`.
