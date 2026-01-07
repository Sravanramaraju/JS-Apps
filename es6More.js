// How to represent a multiLine strings in js we use ` instead of " or '
let desc = `Vignan’s Lara Institute of Technology & Science (VLITS), located in Guntur, Andhra Pradesh, is a 
  private autonomous engineering college established in 2007. It is NAAC A+ accredited, approved by AICTE,
   affiliated with JNTU Kakinada, and offers strong placement opportunities with top MNCs like Amazon, Microsoft, and IBM.`;
console.log(desc);
// string Interpolation:
let firstName = "Sravan";
let lastName = "Ramaraju";
console.log(`${firstName} ${lastName}`);
//Array destructing: (spread) making the array into individual uints
let arr = ["realMe", "LG", "VIVO"];
let [brand1, brand2, brand3] = arr;
// now each value of the array is allotte a new variable
console.log(brand1, brand2, brand3);
// Object destructing:
const movieInfo = {
  nameis: "Dhurandhar",
  maleLead: "Akshaye Khanna",
  director: "Adithya dhar",
  language: "hindi",
};
let { nameis, maleLead, director, language } = movieInfo;
console.log(nameis, maleLead, director, language);
