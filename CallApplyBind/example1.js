const userData = {
  name: "Anil",
  age: 29,
  //   showDetails: function () {
  //     console.log(
  //       `My name is ${this.name} and my age is ${this.age} `,
  //     );
  //   },
  //   showDetails: function (city) {
  //     console.log(
  //       `My name is ${this.name} and my age is ${this.age} my city is ${city}`,
  //     );
  //   },

  showDetails: function (city, country) {
    console.log(
      `My name is ${this.name} and my age is ${this.age} my city is ${city} & my country is ${country}`,
    );
  },
};

const admin = {
  name: "Anil",
  age: 46,
};
const student = {
  name: "Peter",
  age: 19,
};

// userData.showDetails.call(admin); // My name is Anil and my age is 46
// userData.showDetails.call(student); // My name is Peter and my age is 19

//passing parameter
// userData.showDetails.call(userData, "Noida"); // My name is Anil and my age is 29 my city is Noida

//Using apply()
userData.showDetails.apply(userData, ["noida", "India"]); // My name is Anil and my age is 29 my city is noida & my country is India
