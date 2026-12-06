/*-----Rest Operator----*/
//Example1:
function fruits(fruit1, fruit2, ...otherfruits) {
  console.log("fruit1", fruit1); // apple
  console.log("fruit2", fruit2); // banana
  console.log("otherfruits", otherfruits); //  [ 'mango', 'grapes', 'orange' ]
}
fruits("apple", "banana", "mango", "grapes", "orange");

//Example2:
const [leaders, ...others] = [
  "anil",
  "sam",
  "peter",
  "bruce",
  "bhakser",
  "sameer",
];
console.log("leaders", leaders); // anil
console.log("others", others); //[ 'sam', 'peter', 'bruce', 'bhakser', 'sameer' ]

//Example3: Object
const { name, age, ...otherData } = {
  name: "anil",
  age: 30,
  city: "noida",
  email: "anil@test.com",
};
console.log("name", name); //anil
console.log("age", age); // 30
console.log("otherData", otherData); // { city: 'noida', email: 'anil@test.com' }

/*----Spread Operator----*/
//Example1:  for array

let arr1 = [1, 3, 6, 9];
let arr2 = [12, 34, 67];
let arr3 = [...arr1, ...arr2];
console.log(arr3); // [ 1,  3,  6, 9,  12, 34, 67]

//Example2: For Object
const userData = {
  name: "anil",
  age: 30,
  city: "noida",
  email: "anil@test.com",
};
const user1 = { ...userData, name: "Mamata Moger" };

console.log("Original Data :", userData); //  { name: 'anil', age: 30, city: 'noida', email: 'anil@test.com' }
console.log("Copied :", user1); // { name: 'Mamata Moger', age: 30, city: 'noida', email: 'anil@test.com' }
