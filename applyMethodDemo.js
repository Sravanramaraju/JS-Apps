// applyMethodDemo
const stdInfo = {
  stdDetails: function (qualification, mobileNumber) {
    return (
      this.stdRollNo +
      " " +
      this.stdName +
      " " +
      qualification +
      " " +
      mobileNumber
    );
  },
};
const student = {
  stdRollNo: 1,
  stdName: "Sravan",
};
console.log(stdInfo.stdDetails.apply(student, ["B-Tech", 9999999999]));
