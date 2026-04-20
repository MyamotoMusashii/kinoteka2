// Статусы фильма в библиотеке пользователя
export const STATUSES = {
  watching: { key: 'watching', label: 'Смотрю',         color: '#3a7fd7' },
  planned:  { key: 'planned',  label: 'Смотреть позже', color: '#ff6600' },
  watched:  { key: 'watched',  label: 'Просмотрено',    color: '#3bb33b' },
  dropped:  { key: 'dropped',  label: 'Брошено',        color: '#c63d3d' },
};

export const STATUS_KEYS = Object.keys(STATUSES);
