// call backs with synchronous flow
console.log("Hii!!!");
let prices = [10000, 20000, 30000, 40000, 50000];
const newPrices = prices.filter((element) => {
  return element > 20000;
});
console.dir(newPrices);
console.log("Hello");
// js is defautly single threaded but can be made multi threaded...
