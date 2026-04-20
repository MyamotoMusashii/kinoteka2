export default function GenreChips({ genres, selected, onToggle, onClear }) {
  return (
    <div className="chips">
      {genres.map(g => {
        const active = selected.includes(g.id);
        return (
          <button
            key={g.id}
            type="button"
            className={`chip ${active ? 'chip--active' : ''}`}
            onClick={() => onToggle(g.id)}
          >
            {g.name}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button type="button" className="chip chip--clear" onClick={onClear}>
          Сбросить
        </button>
      )}
    </div>
  );
}
