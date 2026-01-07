// Event Logic:
let btn = document.querySelector("#btn");

function sample() {
  alert("Button clicked!!");
}
// btn.onclick = sample;
btn.addEventListener("click", sample);
let newBtn = document.querySelector("#helloBtn");
function hello() {
  alert("Hello");
}
newBtn.addEventListener("click", hello);
const heading = document.querySelector("#heading");
const mouseHover = () => {
  heading.style.color = "red";
};
heading.onmouseenter = mouseHover;
const mouseOut = () => {
  heading.style.color = "";
};
heading.onmouseleave = mouseOut;
let inp = document.querySelector("#inputTag");
let para = document.querySelector("#para");
const inputLogic = () => {
  let userEnteredValue = inp.value;
  para.textContent = userEnteredValue;
};
// Binding the inputLogic function with event Listener
// or we can also do inp.addEventListener("input",func);
inp.oninput = inputLogic;
