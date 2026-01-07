// call Back Hell
const studentDetails = () => {
  console.log("studnet Info");
  setTimeout(() => {
    let rollNumbers = [1, 2, 3, 4];
    console.dir(rollNumbers);
    setTimeout(
      (rollNumber) => {
        const data = {
          nameis: "Sravan",
          qualification: "Under Graduate",
        };
        console.log(
          `student name is ${data.nameis} and his quallification is ${data.qualification} of ${rollNumber}`
        );
      },
      2000,
      rollNumbers[1]
    );
  }, 2000);
};
studentDetails();
