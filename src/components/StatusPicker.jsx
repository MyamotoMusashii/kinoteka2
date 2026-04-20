import { STATUSES, STATUS_KEYS } from '../constants/statuses';

export default function StatusPicker({ current, onChange, onRemove }) {
  return (
    <div className="status-picker">
      {STATUS_KEYS.map(key => {
        const s = STATUSES[key];
        const active = current === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`status-btn ${active ? 'status-btn--active' : ''}`}
            style={active ? { '--status-color': s.color } : undefined}
          >
            {s.label}
          </button>
        );
      })}
      {current && (
        <button className="status-btn status-btn--remove" onClick={onRemove}>
          Убрать
        </button>
      )}
    </div>
  );
}
