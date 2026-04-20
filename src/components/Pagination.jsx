// TMDB ограничивает параметр page <= 500
const TMDB_MAX_PAGE = 500;

// Генерирует массив страниц с многоточиями:
// [1, '...', 4, 5, 6, '...', 42]
function getPageItems(page, total) {
  const siblings = 1;
  const items = [];
  const firstPage = 1;
  const lastPage = total;

  const left = Math.max(firstPage + 1, page - siblings);
  const right = Math.min(lastPage - 1, page + siblings);

  items.push(firstPage);
  if (left > firstPage + 1) items.push('…');
  for (let i = left; i <= right; i++) items.push(i);
  if (right < lastPage - 1) items.push('…');
  if (lastPage > firstPage) items.push(lastPage);

  return items;
}

export default function Pagination({ page, totalPages, onChange }) {
  const max = Math.min(totalPages, TMDB_MAX_PAGE);
  if (max <= 1) return null;

  const go = p => {
    if (p < 1 || p > max || p === page) return;
    onChange(p);
  };

  return (
    <nav className="pagination" aria-label="Страницы">
      <button
        className="pagination__btn"
        onClick={() => go(page - 1)}
        disabled={page <= 1}
      >
        ← Назад
      </button>

      <div className="pagination__nums">
        {getPageItems(page, max).map((p, i) =>
          p === '…' ? (
            <span key={`dots-${i}`} className="pagination__ellipsis">…</span>
          ) : (
            <button
              key={p}
              className={`pagination__num ${p === page ? 'pagination__num--active' : ''}`}
              onClick={() => go(p)}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </button>
          )
        )}
      </div>

      <button
        className="pagination__btn"
        onClick={() => go(page + 1)}
        disabled={page >= max}
      >
        Вперед →
      </button>
    </nav>
  );
}
