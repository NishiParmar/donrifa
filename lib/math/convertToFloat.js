export const convertToFloat = (number, precision) => {
  return parseFloat(number).toFixed(precision);
};
export const CountPercentage = (total, goal) => {
  if (!total || total <= 0 || !goal || goal <= 0) return 0;
  let Percentage = (goal / total) * 100;
  if (Percentage > 100) {
    return 100;
  }
  else {
    return Percentage?.toFixed(1);
  }
}