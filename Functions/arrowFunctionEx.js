/*----- Arrow Function--- */

const add = () => {
  return 2 + 2;
};
console.log(add(3, 6)); // 4

const add1 = (a, b) => {
  console.log(a + b);
};
add1(5, 9); // 14

//Without return => writing on one line
const addEx = (a, b) => a + b;
console.log(addEx(10, 20)); // 30

const addValid = (a, b) => {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  } else {
    return `Not a valid input`;
  }
};
console.log(addValid(100, 200)); // 300
console.log(addValid("mamamta", "100")); // Not a valid input

const square = (num) => num * num;
console.log(square(2)); // 4

// Arrow Function return Object
const user = () => {
  name: "abc";
};
console.log(user()); // undefined

const userArrow = () => ({
  name: "abc",
});

console.log(userArrow()); // { name: 'abc' }

//Hoisting
userFunc(); // Hoistin Works here
function userFunc() {
  console.log("Hoistin Works here");
}
// userFunc1(); // does not works here hoisting bcz of function expression
// const userFunc1 = () => ({ name: "abc" });

//arguments
// const getAllFunc = () => {
//   console.log("args in arrow function", arguments);  // arumnets doest work in arrow function
// };
// getAllFunc("apple", "banana");

function getAll() {
  console.log(arguments); //  { '0': 'apple', '1': 'banana' }
}

getAll("apple", "banana");
