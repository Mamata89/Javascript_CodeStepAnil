/*----IIFE-----*/
(function () {
  var fruitName = "apple";
  console.log(fruitName); // apple
})();

// passing parameter
(function (color) {
  console.log(color); // green
})("green");

//using arrow function ijn IIFE
((color) => {
  let fruit = "banana";
  console.log(fruit, color);
})("purple"); // banana purple

// Inside variable we can store arrow function
const store = () => {
  return 2 * 2;
};
console.log(store()); // 4

//Make private property with IIFE
const counter = () => {
  var count = 0;
  return {
    increment: function () {
      count++;
      console.log(count);
    },
    decrement: function () {
      count--;
      console.log(count);
    },
  };
};

console.log(count); // count is not defined
// counter.increment(); // 1
// counter.increment(); // 2
// counter.increment(); // 3
