/* Functions Example   */

//Function Expression
const greet = function sayHi() {
  console.log("hiii");
};
greet(); // hiii

// Arrow Function
const add = (a, b) => {
  return a + b;
};
console.log(add(2, 5)); // 7

//Function with Parameter
function sum(a, b) {
  console.log(a + b);
}
sum(40, 50); // 90

//Anonymous Function
const info = function () {
  console.log("Anonymous Function");
};
info(); // Anonymous Function

//IIFE
(function () {
  console.log("IIFe");
})(); // IIFE

/* -----HOF-----*/
function callbackFunc(name) {
  // callback Functiin
  return `Hello ${name}`;
}
function processUserInput(callbackFnc) {
  const name = "Mamata";
  console.log(callbackFnc(name));
}
processUserInput(callbackFunc); // Hello Mamata

// Async Function
async function test() {
  return "Hello";
}
test().then((val) => console.log(val)); // HEllo
