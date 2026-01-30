export const getPercentageRatio = (total, current) => {
  if (Number(total) == 0 || Number(current) == 0) {
    return 0;
  }
  return (current * 100) / total;
};
