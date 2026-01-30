export const getPriceSlots = (min, max) => {
  let slotGap = ((max - min) * 10) / 100;
  let slots = [];
  let start = min;
  let end = max;

  Array.from(new Array(10)).map((item) => {
    start + slotGap <= end + slotGap
      ? slots.push({
          minPrice: parseInt(start),
          maxPrice:
            start + slotGap < end ? parseInt(start + slotGap) : parseInt(end),
        })
      : "";
    start = start + slotGap + 1;
  });
  return slots;
};
