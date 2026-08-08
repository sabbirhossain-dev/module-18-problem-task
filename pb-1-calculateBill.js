const calculateBill = (amount, taxRate = 0.05) => {
  let totalBill = amount + amount * taxRate;
  return totalBill;
};

console.log(calculateBill(1000));
console.log(calculateBill(1000, 0.1));
