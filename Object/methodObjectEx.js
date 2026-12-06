/*  methods in Object      */

// Example1:

// let userDetails = {
//   name: "anil",
//   age: 30,
//   city: "Delhi",
//   greet: function () {
//     console.log("Hiii");
//   },
// };
// userDetails.greet();  // Hiii

let userDetails = {
  name: "anil",
  age: 30,
  city: "Delhi",
  greet: function () {
    return `${this.name}, How are you?`;
  },
  info: function (from) {
    return `Hello ${this.name}, I am from ${from}`;
  },
  hello: function (from) {
    return `${this.greet()} , this is ${from}`;
  },
};
console.log(userDetails.greet()); // anil, How are you?
console.log(userDetails.info("Delhi")); // Hello anil, I am from Delhi
console.log(userDetails.hello("Delhi")); // anil, How are you? , this is Delhi
