// for Loop:
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
// while Looop:
let i = 1;
while (i <= 10) {
  console.log(i++);
}
// do while
let j = 1;
do {
  console.log(j++);
} while (j <= 10);
// New loops in js : Difference between for in and for of
// 1.for of: these loops are used to retreive data from iterables
let pnames = ["realMe", "Samsung", "MI"];
for (names of pnames) {
  console.log(names);
}
// for in loop returns only index
for (names in pnames) {
  console.log(names);
}
let Employee = {
  eName: "Sravan",
  eId: 3849,
  eSalary: 100000,
};
for (let info in Employee) {
  console.log(`The ${info} of the Employee is:${Employee[info]}`);
}
let str = "Vignan's Laura";
for (strs of str) {
  console.log(strs);
}
