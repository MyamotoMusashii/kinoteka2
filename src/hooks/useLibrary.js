import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

// Библиотека пользователя: статус + личная оценка для каждого фильма.
// Структура записи:
//   { id, title, poster_path, vote_average, release_date,
//     status: 'watching'|'planned'|'watched'|'dropped'|null,
//     userRating: 1..10 | null,
//     addedAt, updatedAt }
const keyFor = userId => `kp_library_${userId || 'guest'}`;

// Миграция: если у пользователя остались старые «избранные» — переносим в библиотеку
// со статусом «Смотреть позже».
function migrate(userId) {
  const libKey = keyFor(userId);
  if (localStorage.getItem(libKey)) return;
  const oldKey = `kp_favorites_${userId || 'guest'}`;
  const raw = localStorage.getItem(oldKey);
  if (!raw) return;
  try {
    const favorites = JSON.parse(raw);
    const now = Date.now();
    const library = favorites.map(f => ({
      ...f,
      status: 'planned',
      userRating: null,
      addedAt: now,
      updatedAt: now,
    }));
    localStorage.setItem(libKey, JSON.stringify(library));
  } catch {}
}

const read = userId => {
  migrate(userId);
  try {
    return JSON.parse(localStorage.getItem(keyFor(userId)) || '[]');
  } catch {
    return [];
  }
};

const snapshot = movie => ({
  id: movie.id,
  title: movie.title,
  poster_path: movie.poster_path,
  vote_average: movie.vote_average,
  release_date: movie.release_date,
});

export function useLibrary() {
  const { user } = useAuth();
  const userId = user?.id;
  const [items, setItems] = useState(() => read(userId));

  useEffect(() => { setItems(read(userId)); }, [userId]);

  useEffect(() => {
    localStorage.setItem(keyFor(userId), JSON.stringify(items));
  }, [items, userId]);

  const getItem = useCallback(id => items.find(m => m.id === id) || null, [items]);
  const getStatus = useCallback(id => getItem(id)?.status || null, [getItem]);
  const getUserRating = useCallback(id => getItem(id)?.userRating ?? null, [getItem]);
  const getByStatus = useCallback(s => items.filter(m => m.status === s), [items]);

  // Создает или обновляет запись. patch — любые поля из записи.
  const upsert = useCallback((movie, patch) => {
    setItems(prev => {
      const now = Date.now();
      const existing = prev.find(m => m.id === movie.id);
      if (existing) {
        return prev.map(m => m.id === movie.id ? { ...m, ...snapshot(movie), ...patch, updatedAt: now } : m);
      }
      return [
        ...prev,
        { ...snapshot(movie), status: null, userRating: null, addedAt: now, updatedAt: now, ...patch },
      ];
    });
  }, []);

  const setStatus = useCallback((movie, status) => upsert(movie, { status }), [upsert]);
  const setUserRating = useCallback((movie, userRating) => upsert(movie, { userRating }), [upsert]);

  const removeItem = useCallback(id => {
    setItems(prev => prev.filter(m => m.id !== id));
  }, []);

  return { items, getItem, getStatus, getUserRating, getByStatus, setStatus, setUserRating, removeItem };
}
