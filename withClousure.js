const counterResult = (() => {
  let counter = 0;
  return function () {
    counter++;
    return counter;
  };
})(); //self innvoking of inner function when external function is called...
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
