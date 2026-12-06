const userData = new Map();
userData.set("name", "Anil");
userData.set("age", 30);
userData.set("email", "amil@test.com");
userData.set(1, "This is number");
userData.set(true, "This is boolean");
// console.log(userData);
/*---Output---*/
// Map(5) {
//   'name' => 'Anil',
//   'age' => 30,
//   'email' => 'amil@test.com',
//   1 => 'This is number',
//   true => 'This is boolean'
// }

//To get the data
console.log(userData.get("name")); // Anil
console.log(userData.get(1)); // This is number

//has() => to check whether the value exists or nt
console.log(userData.has("email")); // true

//Delete
userData.delete(true);
console.log(userData); // true is deleted

//To clear whole data
// userData.clear();
// console.log(userData);  //Map(0) {}

//To check the size of an object
console.log(userData.size);

//To apply loop
userData.forEach((item) => console.log(item)); // Anil 30 amil@test.com This is a number
