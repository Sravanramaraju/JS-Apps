// validation logic :
const validateFunc = () => {
  // request data gathering logic:
  let username = document.getElementById("userName").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let Email = document.getElementById("Email").value;
  //   let regExprsn = /^[0-9][a-z][A-Z]$/;
  //   validation Logic:
  //   using conditional statement
  let mobileregexp = /^[0-9]+$/;
  let mobileNo = document.getElementById("mobileNo").value;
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
  //   if (!regExprsn.test(password)) {
  //     alert("password should be combination of a-z A-Z and 0-9");
  //     return false;
  //   }
  if (confirmPassword != password) {
    alert("Mismatch of passwords");
    return false;
  }
  if (!mobileregexp.test(mobileNo) || mobileNo.length != 10) {
    alert("Incorrect mobile Number format");
    return false;
  }
  if (Email == "") {
    alert("Email feild canot be empty!!");
    return false;
  }
  return true;
};
// let Form = document.getElementById("form");
// Form.onsubmit = function () {
//   return validateFunc(); //can also be done  by this
// };
