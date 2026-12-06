/*  for..in loop  */
let userDetails = {
  name: "anil",
  age: 30,
  city: "Delhi",
  address: {
    sector: 29,
  },
};

for (key in userDetails) {
  console.log(key); // name age city
}

for (key in userDetails) {
  console.log(userDetails[key]); // anil 30 Delhi { sector: 29 }
}

console.log(userDetails.address.sector); // 29
