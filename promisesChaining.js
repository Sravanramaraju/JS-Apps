// Promises Chaining :
const ticketBooking = () => {
  return new Promise((resolve, reject) => {
    resolve("ticket Booked!!");
  });
};
const popCorn = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "get PopCorn!!");
  });
};
const coke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "get coke!!");
  });
};
ticketBooking()
  .then((result) => {
    return popCorn(result);
  })
  .then((result) => {
    return coke(result);
  })
  .then((result) => {
    console.log("Enjoy your movie" + result);
  })
  .catch((error) => {
    console.log(error);
  });
