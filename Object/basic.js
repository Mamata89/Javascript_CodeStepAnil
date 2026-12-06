let userDetails = {
  name: "anil",
  age: 30,
  city: "Delhi",
};

console.log(userDetails.name); // anil
console.log(userDetails.age); // 30
console.log(userDetails.city); // Delhi
console.log(userDetails["name"]); // anil
// console.log(userDetails[name]);   // error

let key = "age";
console.log(userDetails.key); // undefined
console.log(userDetails[key]); // 30
console.log(userDetails["age"]); // 30
console.log(userDetails.age); // 30

// To update name property
userDetails.name = "Tapas";
console.log(userDetails["name"]); // "Tapas"

//To add property
userDetails.email = "abc@test.com";
console.log(userDetails.email); // abc@test.com
console.log(userDetails["email"]); //  abc@test.com
// console.log(userDetails[email]); // error

let keyName = "name";
console.log(userDetails[keyName]);

//To Delete
console.log("Before Delete", userDetails); // Before Delete { name: 'Tapas', age: 30, city: 'Delhi', email: 'abc@test.com' }
delete userDetails.email;
console.log("After Details", userDetails); // After Details { name: 'Tapas', age: 30, city: 'Delhi' }
