//Example1:
const userData = [
  { name: "Mamata", isActive: true },
  { name: "Peter", isActive: false },
  {
    name: "Sam",
    isActive: true,
  },
];

const userDetais = userData
  .filter((user) => user.isActive)
  .map((user) => user.name.toUpperCase());

console.log(userDetais); // [ 'MAMATA', 'SAM' ]

//Example2:
// const obj = {
//   value: 10,
//   add: function (a) {
//     this.value += a;
//     console.log(this.value); // 30
//   },
// };
// obj.add(20);

//Example3:  Full Program  => Function Chaing  (return this IS VERY IMP)

const obj = {
  value: 10,
  add: function (a) {
    this.value += a;
    return this;
  },
  sub: function (a) {
    this.value = -a;
    return this;
  },
  mul: function (a) {
    this.value *= a;
    return this;
  },
  print: function () {
    return this.value;
  },
};

console.log(obj.add(10).sub(5).print());
