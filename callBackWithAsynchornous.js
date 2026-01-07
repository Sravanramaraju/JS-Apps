// call back with asynchronous
console.log("hii!");
setTimeout(() => {
  console.log("Hello!!!");
}, 2000); //waits 2 sec to print Hello!!!
console.log("How are you!!!");
// Asynchronous nature is non-blocking it prevents drawbacks like deadlock
