//Example : this keyword with Arrow function and normal function

let username = "Sameer";
const userData = {
  username: "Arjun",
  age: 29,
  //   getData: function () {
  //     console.log(this.username); //Arjun
  //   },
  //   getData1: () => {
  //     console.log(this.username); //undefined  => cannot acess this in arrow function
  //   },
  getData2: () => {
    console.log(this.username);
  },
};
// userData.getData();
// userData.getData1();
userData.getData2();
