const getLowestPrice = (prices) => {
  let minValue = Math.min(...prices);
  return minValue;
};

console.log(getLowestPrice([340, 120, 560, 90]));
