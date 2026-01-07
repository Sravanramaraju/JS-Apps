// Bind Method :Binding one object to another
const movieInfo = {
  movieDetails: function () {
    return this.heroName + " " + this.villainName;
  },
};
const pushpa = {
  heroName: "Allu Arjun",
  villainName: "fahad fassil",
};
let res = movieInfo.movieDetails.bind(pushpa);
console.log(res());
