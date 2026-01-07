// call stack execution
function one() {
  two();
  console.log("one");
}
function two() {
  three();
  console.log("two");
}
function three() {
  console.log("three");
}
one();

// call back function syntax types
// call back function as anonymous function :
let prices = [20000, 30000, 50000, 40000];
const reducedPrices = prices.map((price) => {
  price = price - 5000;
  return price;
});
console.dir(reducedPrices);
// call Back functions with name :
function sample() {
  console.log("Hii");
}
function demo(callBack) {
  return callBack;
}
demo(sample()); //sample is the name  of call back function
