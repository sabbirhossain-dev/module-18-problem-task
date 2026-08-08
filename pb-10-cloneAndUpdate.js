const cloneAndUpdate = (arr, index, newValue) => {
  const result = [...arr];
  result[index] = newValue;
  return result;
};

console.log(cloneAndUpdate([5, 10, 15], 1, 99));
