// movie rating:
const movieRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 4.5;
    if (rating >= 4) {
      resolve("good Movie");
    } else {
      reject("Waste of our time");
    }
  });
};
// How to call this promise using async() and await()
const movieResult = async () => {
  try {
    const result = await movieRating();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
movieResult();
