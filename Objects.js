const movieInfo = {
  movieName: "Dhurandhar",
  directorName: "Adithya Dhar",
  maleLead: "Akshaye Khanna",
};
console.log(movieInfo.directorName);
console.log(movieInfo["directorName"]);
// for in loop to access an object:
for (key in movieInfo) {
  console.log(`The ${key} is ${movieInfo[key]}`);
}
// advanced methods:
// object.keys():- retreive all the property names:
// these objects convert this object into the class form
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});
// Object.values() :-
Object.values(movieInfo).forEach((value) => {
  console.log(value);
});
// Object.entries() :- to print the both keys and values
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
// using for of:
for (let [prop, val] of Object.entries(movieInfo)) {
  console.log(`the ${prop} of ${val}`);
}
// nestedObject
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0]);
console.log(myObj.cars[0].models);
// cart Object
const cartItems = {
  products: [
    { pID: 1001, productName: "Drone", price: "7000" },
    { pID: 1002, productNme: "AC", price: "30000" },
  ],
  shippingAdress: {
    street: "Brodipet",
    areaName: "Guntur 1 Town",
    pinCode: 522002,
    landMark: "Master Minds",
  },
  totalPrice: this.products[0].price + this.products[1].price,
  userInfo: { name: "Sullai", id: 69 },
};
// from above cart Object we want the userName:
console.log(cartItems.userInfo.name);
