//Example1
let user = {
  name: "anil",
  age: 29,
  moreDetails: function () {
    console.log("This is more Details function");
  },
};
user.moreDetails(); // This is more Details function

//Example2:
let userData = {
  name: "Mamata",
  age: 29,
  moreDetails: function () {
    console.log(`This is ${this.name} and house no is ${address.houseno}`); //This is Mamata and house no is 45
  },
};
let address = {
  city: "Banglore",
  houseno: 45,
};
userData.moreDetails();
