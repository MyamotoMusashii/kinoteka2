import { useMemo, useState } from 'react';
import { STATUSES, STATUS_KEYS } from '../constants/statuses';
import { useLibrary } from '../hooks/useLibrary';
import MovieGrid from '../components/MovieGrid';

const TABS = [
  { key: 'all', label: 'Все' },
  ...STATUS_KEYS.map(k => ({ key: k, label: STATUSES[k].label })),
];

export default function LibraryPage() {
  const { items } = useLibrary();
  const [tab, setTab] = useState('all');

  const counts = useMemo(() => {
    const acc = { all: items.length };
    for (const k of STATUS_KEYS) acc[k] = 0;
    for (const m of items) if (m.status) acc[m.status]++;
    return acc;
  }, [items]);

  const visible = useMemo(() => {
    const list = tab === 'all' ? items : items.filter(m => m.status === tab);
    // Недавно обновленные выше
    return [...list].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }, [items, tab]);

  return (
    <main className="page">
      <h1 className="page__title">Моя библиотека</h1>

      <div className="tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`tab ${tab === t.key ? 'tab--active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            <span className="tab__count">{counts[t.key]}</span>
          </button>
        ))}
      </div>

      <MovieGrid
        movies={visible}
        empty={
          tab === 'all'
            ? 'Библиотека пуста. Добавляйте фильмы со страницы фильма.'
            : 'В этой категории пока нет фильмов.'
        }
      />
    </main>
  );
}
