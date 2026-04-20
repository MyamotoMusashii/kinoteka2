import { getRatingColor } from '../utils/getRatingColor';

const NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function UserRating({ value, onChange }) {
  return (
    <div className="user-rating">
      <span className="user-rating__label">Ваша оценка:</span>
      <div className="user-rating__nums">
        {NUMS.map(n => {
          const active = value === n;
          const cls = `user-rating__num user-rating__num--${getRatingColor(n)} ${
            active ? 'user-rating__num--active' : ''
          }`;
          return (
            <button
              key={n}
              className={cls}
              onClick={() => onChange(active ? null : n)}
              title={active ? 'Снять оценку' : `Поставить ${n}`}
            >
              {n}
            </button>
          );
        })}
      </div>
      {value != null && (
        <span className={`user-rating__value user-rating__value--${getRatingColor(value)}`}>
          {value}/10
        </span>
      )}
    </div>
  );
}
