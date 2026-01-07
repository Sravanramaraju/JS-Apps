console.log(typeof "Hello!!");
console.log(typeof 99.899);
console.log(typeof 990994949494930393385498574854853474985374398);
var empid = 990;
console.log(typeof empid);
var ename = "Sravan";
console.log(typeof ename);
let contractEmployee = true;
console.log(typeof contractEmployee);
var PF = NaN;
console.log(typeof PF);
let esi = null;
console.log(typeof esi);
let arr = [1, 2, 3, 4];
console.log(typeof arr);
var custInfo = {
  cid: 2001,
  cName: "Kiran Kumar",
};
console.log(typeof custInfo);
var tcsTurnover = BigInt(445543545454545454);
console.log(typeof tcsTurnover);
var pName = Symbol("Samsung");
console.log(typeof pName);
var pName1 = Symbol("samsung");
console.log(pName == pName1); //False
var pName = "RealMe";
// es-6 keywords
let pDesc = "abc";
const price = 30000;
// DrawBacks of var: 1.It doesnt warn us when we reclare the variable newly
var pName = "Samsung";
console.log(pName);
for (var i = 1; i <= 10; i++) {
  console.log("Inner i", i);
}
console.log("Outer i value", i); //Outside the loop i shouldndot be accessed
// let pDesc = "hello"; //in let this drawback is convered
// for (const i = 1; i <= 10; i++) {
//   console.log("Inner i", i);
// }
const panCard = "SOGPS9961J";
console.log(panCard);
// Operators in JavaScript
// 1.Arithmetic Operators:
let a = 20,
  b = 10;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
// Expressions
console.log(a + b + "hi"); //concatination of a number to a string..
console.log("hi" + a + b); //here addition is not done and string concatination is done between 20 and 10
console.log("20" - "10");
// even though the input is given as 2 strings internally the subtraction is done
console.log("20" * "10");
// same here
console.log("20" * "hello"); //NaN
console.log("20" / "2"); //10
// key:Interally the input is converted as a number by the  java  Script
console.log("20" / 2); //10
// Assignment Operators:
let c = 20; //Literal syntax
console.log(a == c);
console.log(a === c);
let d = new Number(20); //Object Syntax
console.log(b == d);
console.log(b === d);
