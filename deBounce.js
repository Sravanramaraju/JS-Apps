// request data capturing logic :
let btn = document.querySelector("#demo");
let clickResult = document.querySelector("#sample");
let triggerResult = document.querySelector("#simple");
// Business Logic :
let clickCount = 0;
let triggerCount = 0;
function deBounce(fn, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn();
    }, delay);
  };
}
const debounceResult = deBounce(() => {
  triggerCount++;
  triggerResult.innerHTML = `triggered ${triggerCount}`;
}, 1000);
btn.addEventListener("click", function () {
  clickCount++;
  clickResult.innerHTML = `user entered characters ${clickCount}`;
  debounceResult();
});
