// Bubble game :
// randome number is generated:
let bubbleGame = new Promise((resolve, reject) => {
  let randomNumber = Math.floor(Math.random() * 9) + 1;
  console.log(`The score obtained is : ${randomNumber}`);
  if (randomNumber >= 5) {
    resolve("High Score");
  } else {
    reject("Low Score");
  }
});
bubbleGame
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
