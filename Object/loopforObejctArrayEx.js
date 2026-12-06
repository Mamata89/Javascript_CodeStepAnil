/* Loops used for Array  and Obejcts */

const fruits = ["apple", "banana", "cherry"];

// 1. for...of loop (Best for simple value iteration)
for (const fruit of fruits) {
  console.log(fruit); // apple banana cherry
}

// 2. Standard for loop (Best when you need the index or break/continue)
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]); // 0 apple 1 banana 2 cherry
}

// 3. .forEach() method
fruits.forEach((fruit) => console.log(fruit)); // apple banana cherry

/** Objects */

const user = { name: "Alex", role: "Developer", age: 28 };

// 1. for...in loop (Iterates over keys)
for (const key in user) {
  //   console.log("Objects Key", key); // name role age
  console.log(user[key]); //  Alex Developer 28
}

// 2. Object.entries() with for...of (Modern, clean key-value iteration)
console.log(Object.entries(user)); // [ [ 'name', 'Alex' ], [ 'role', 'Developer' ], [ 'age', 28 ] ]

for (const [key, value] of Object.entries(user)) {
  console.log(value); //  Alex Developer 28
}

// 3. Object.keys() or Object.values() with .forEach()
console.log(Object.values(user)); //[ 'Alex', 'Developer', 28 ]

Object.values(user).forEach((val) => {
  console.log(val); //  Alex Developer 28
});
