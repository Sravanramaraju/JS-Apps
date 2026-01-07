let userName = document.querySelector("#userName");
let submit = document.querySelector("#click");
let para = document.querySelector("#para");
submit.onclick = function (event) {
  event.preventDefault(); //in forms when we click on button it automatically refreshes the page it prevents from happening that...
  let userNameVal = userName.value;
  para.append(userNameVal);
};
