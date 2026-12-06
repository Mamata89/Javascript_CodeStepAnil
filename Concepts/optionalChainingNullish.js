/*----Optional Chaining----*/
const users = {
  name: "Anil",
};

console.log(users.name); // Anil
console.log(users.address); // undefined
// console.log(users.address.city); // error
console.log(users?.address?.city); // undefined

let arr = [10, 20, 30, 40];
arr = null;
// console.log(arr[0]); // error
console.log(arr?.[0]); // undefined

/*----Nullish-----*/
let data = 10;
console.log(data || "not a valid value"); // 10

let data1 = 0;
console.log(data1 || "not a valid value"); // not a valid value

let data3 = null;
console.log(data3 || "Not a valid value"); // not a valid value

let data4 = undefined;
console.log(data4 || "Not a valiv value"); // not a valid value
