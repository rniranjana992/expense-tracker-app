export const getPercentage = (spent, limit) => {
  if (limit === 0) return 0;
  return Math.min(Math.round((spent / limit) * 100), 100);
};
