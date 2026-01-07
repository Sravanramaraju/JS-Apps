// camel Case Syntax:
let studentName = "Sravan";
// Pascal case syntax:
// class Student : starting case is Capital
// assigning grades to students based on marks using conditions:
let marks = 80;
let grade;
if (marks >= 60) {
  if (marks > 90 && marks <= 100) {
    grade = "A";
    console.log("The Assingned grade is " + grade);
  } else if (marks > 80 && marks <= 90) {
    grade = "B";
    console.log("The Assingned grade is " + grade);
  } else if (marks > 70 && marks <= 80) {
    grade = "C";
    console.log("The Assingned grade is " + grade);
  } else {
    grade = "D";
    console.log("The Assingned grade is " + grade);
  }
} else {
  console.log("No eligible grade");
}
