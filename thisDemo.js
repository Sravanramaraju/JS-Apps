// this keyword :
const empInfo = {
  empFname: "Sravan",
  empLname: "Ramaraju",
  fullName: function () {
    return this.empFname + " " + this.empLname;
  },
};
console.log(empInfo.fullName());
