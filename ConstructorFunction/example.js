//Example1:
// function User() {
//   this.name = "Mamata";
// }
// const student = new User();
// console.log(student); // User { name: 'Mamata' }

//Example2:
function UserDetails(name, age) {
  ((this.name = name), (this.age = age));
}
const student = new UserDetails("Peter", 29);
const admin = new UserDetails("Sam", 26);
console.log(student); // UserDetails { name: 'Peter', age: 29 }
console.log(admin); // UserDetails { name: 'Sam', age: 26 }

//Example3:
function Car(model, brand) {
  this.model = model;
  this.brand = brand;
  //   return 100;  // no effect
  //   return { name: "Anil" }; // { name: 'Anil' } { name: 'Anil' }  => Dont add any object it will  dispaly this only
}
let tata = new Car("tata", "altroz");
let mahindra = new Car("mahindra", "X34");

console.log(tata, mahindra); // Car { model: 'tata', brand: 'altroz' } Car { model: 'mahindra', brand: 'X34' }
