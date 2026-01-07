// without using CLousure :
let counter = 1; //global scope Variable
const counterResult = () => {
  let counter = 0; //local scope Variable
  counter += 1;
  return counter;
};
// priority : local > global
let r = counterResult();
let e = counterResult();
let s = counterResult();
console.log(r, e, s);
