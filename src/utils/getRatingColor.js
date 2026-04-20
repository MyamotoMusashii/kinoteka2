// Зеленый ≥ 7, серый 5–7, красный < 5 (как на Кинопоиске)
export const getRatingColor = rating => {
  if (!rating) return 'gray';
  if (rating >= 7) return 'green';
  if (rating >= 5) return 'gray';
  return 'red';
};
