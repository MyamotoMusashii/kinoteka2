import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMovies } from '../api/tmdb';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchBar() {
  const [q, setQ] = useState('');
  const [suggest, setSuggest] = useState([]);
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(q);
  const nav = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    if (debounced.trim().length < 2) {
      setSuggest([]);
      return;
    }
    let cancelled = false;
    searchMovies(debounced).then(r => {
      if (!cancelled) setSuggest(r.results.slice(0, 6));
    });
    return () => { cancelled = true; };
  }, [debounced]);

  useEffect(() => {
    const onClick = e => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const submit = e => {
    e.preventDefault();
    if (q.trim()) {
      nav(`/search?q=${encodeURIComponent(q.trim())}`);
      setOpen(false);
    }
  };

  return (
    <form className="search" onSubmit={submit} ref={ref}>
      <input
        value={q}
        onChange={e => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Фильмы, сериалы, персоны"
      />
      {open && suggest.length > 0 && (
        <ul className="search__suggest">
          {suggest.map(m => (
            <li
              key={m.id}
              onClick={() => {
                nav(`/movie/${m.id}`);
                setQ('');
                setOpen(false);
              }}
            >
              <span>{m.title}</span>
              <span className="search__year">{m.release_date?.slice(0, 4) || ''}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
