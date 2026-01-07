// simple function
function showMsg() {
  console.log("Show");
}
// function with params
function mul(n1, n2) {
  console.log(n1 * n2);
}
mul(88, 99);
// function with parmeters and return type
function add(n1, n2) {
  return n1 + n2;
}
console.log(add(69, 0));
// Params vs Arguments:
// the arguments are shared durring the calling function and parameters are given during function definition...
const arrowFunc = () => {
  console.log("Arrow Function");
};
arrowFunc();
// arrow function with parameters
const arrowFunc1 = (n) => {
  console.log(`the passed n value is: ${n}`);
};
// arrow function with 2 or more parameters
const arrowFunc2 = (n1, n2) => {
  console.log(`The sum of passed values is: ${n1 + n2}`);
};
arrowFunc2(10, 20);
// simpler way: in single line no need to use the return keyword
const arrowFunc3 = (n1, n2) => n1 + n2;
res = arrowFunc3(10, 20);
console.log(res);
const arrowFunc4 = (a, b) => {
  console.log(a);
  console.log(b);
};
arrowFunc4(69, 75);
// Need for rest parameter
const arrowFunc5 = (a, b) => {
  console.log(a);
  console.log(b);
};
arrowFunc5(5, 4, 3, 2, 1); //multiple parameters passed
// Rest Parameter: to pass multiple values among less parameters
const arrowFunc6 = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c);
}; //rest parameter can only be placed as the last parameter else all others also join the rest variable
arrowFunc6(1, 2, 3, 4, 5, 6, 7, 8);
// default parameters:
const arrowFunc7 = (n1, n2 = 30) => {
  console.log(n1 + n2);
};
arrowFunc7(10, 20); //the default params are applied only when we didnt pass any value else the passed value is taken.
const arrowFunc8 = (a = 10, b) => {
  console.log(a, b);
};
arrowFunc8(80);
