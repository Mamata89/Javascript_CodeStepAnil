/*-----Calback Function--- ---*/

//Example1
function greet() {
  console.log("hello");
}
greet(); // Hello

//Example2
function greet1(name) {
  console.log("Hello", name);
}
greet1("Anil"); // Hello Anil

//We can pass parameter

function greet3(name, callback) {
  console.log(`Hello ${name}`); // Hello MAmata
  return callback(name);
}

function bye(name) {
  console.log(`Bye ${name}`); // Bye MAmata
}
greet3("MAmata", bye);

// Mostly used way of callback function
function greet4(name, callbackFunc) {
  console.log(`Name is: ${name}`); // Name is: Sam
  return callbackFunc(name);
}
greet4("Sam", function (username) {
  console.log(`UserNAme is ${username}`); //UserNAme is Sam
});

// using setTimeout
function callbckFunction() {
  console.log("Hello"); // HEllo (after 2 sec)
}
setTimeout(callbckFunction, 2000);
