// validation logic :
const validateFunc = () => {
  // request data gathering logic:
  let username = document.getElementById("userName").value;
  let password = document.getElementById("password").value;
  //   let regExprsn = /^[0-9][a-z][A-Z]$/;
  //   validation Logic:
  //   using conditional statement
  if (username == "") {
    alert("Please enter user name!!!"); //same thing can be done using required attribute
    return false;
  }
  if (password == "") {
    alert("Please enter password!!!");
    return false;
  }
  if (password.length < 8 || password.length > 12) {
    alert("Not enough characters!!");
    return false;
  }
  if (!regExprsn.test(password)) {
    alert("password should be combination of a-z A-Z and 0-9");
    return false;
  }
  return true;
};
// let Form = document.getElementById("form");
// Form.onsubmit = function () {
//   return validateFunc(); //can also be done  by this
// };
