import { useEffect } from 'react';

// Модальный плеер для YouTube-трейлеров
export default function TrailerPlayer({ videoKey, onClose }) {
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!videoKey) return null;

  return (
    <div className="trailer" onClick={onClose}>
      <div className="trailer__frame" onClick={e => e.stopPropagation()}>
        <button className="trailer__close" onClick={onClose} aria-label="Закрыть">×</button>
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
          title="Трейлер фильма"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
