/*------1.Array Destructuring ----- */
//1. Basic assignment
const colors = ["red", "green", "blue"];
const [first, sec] = colors;
console.log(first, sec); // first = "red", second = "green"

//2. Skipping elements
const [, , third] = colors;
console.log(third); // blue

//3. Default values
const [a = 1, b = 2] = [10];
console.log(a); // 10

//4. Rest syntax (...)
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log(head, tail); // 1 [ 2, 3, 4, 5 ]

//5. Swapping variables
let x = 1,
  y = 2;
[x, y] = [y, x];
console.log(x, y); // 2 1

/*-----2. Object Destructuring----*/
//1. Basic assignment.
const user = { name: "Aarav", age: 28, role: "Developer" };
const { name, role } = user;
console.log(name, role); // Aarav Developer

//2. Renaming variables
const { name: userName } = user;
console.log(userName); // Aarav

//3. Default values
const { city = "Bangalore", age: userAge } = user;
console.log(city, userAge); // Bangalore 28

//4. Rest properties (...)
const users = { username: "Anil", age: 28, role: "Developer" };
const { username, ...others } = users;
console.log(username, others); // Anil { age: 28, role: 'Developer' }

/*----3. Nested & Function Parameter Destructuring----*/
//1. Nested structures.
const profile = { id: 101, address: { city1: "Bangalore" } };
const {
  address: { city1 },
} = profile;
console.log(city1);

//2. Function parameters.
function greet({ name, greeting = "HEllo" }) {
  return `${greeting} ${name}`;
}
console.log(greet({ name: "priya" })); // HEllo priya
