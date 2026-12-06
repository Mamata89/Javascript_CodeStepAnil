// const user = {
//   name: "Mamata",
//   age: 29,
//   greet: function () {
//     console.log(this.name);
//   },
// };
// const newObj = user.greet.bind(user);
// newObj(); // Mamata

// const newObj1 = user.greet;
// newObj1.bind(user)(); // Mamata

//Example2:
const admin = {
  name: "Sam",
  age: 20,
};
const student = {
  name: "Peter",
  age: 30,
};
const userData = {
  name: "Anil",
  age: 19,
  greet: function () {
    console.log(this.name);
  },
};

const newObj = userData.greet.bind(student);
newObj();
// newObj.bind(student)();

//Example3:
const std = {
  name: "Sam",
  age: 40,
};
const admn = {
  name: "Peter",
  age: 67,
};
function greetFun() {
  console.log("greetFunc", this.name);
}
const newObj1 = greetFun.bind(student);
newObj1(); // greetFunc Peter
// greetFun.bind(admin)();
