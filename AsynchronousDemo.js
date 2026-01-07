console.log("First");
setTimeout(() => {
  console.log("Second");
}, 2000);
setTimeout(() => {
  console.log("third");
}, 0);
console.log("Four");
