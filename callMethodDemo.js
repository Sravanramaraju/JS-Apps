// call() method
const productInfo = {
  productDetails: function (rating, price) {
    return this.productId + " " + this.productName + " " + rating + " " + price;
  },
};
const product = {
  productId: 1001,
  productName: "iPhone",
};
// call is used to access the properties of one object into another object
console.log(productInfo.productDetails.call(product, 4, 100000));
