//Example1 : For Object
let obj = {
  name: "Peter",
};
let user = obj;
user.name = "Bruce";
console.log(obj); // {name: "Bruce"}   => Orignal Object changes bez of memory locaton copied not only the value

console.log(user); // {name: "Bruce"}

//Example2 : For Variable
let x = 10;
let y = x;
y = 20;
console.log(x); // proginal value dinnchanged => bcz values are  only
console.log(y);

// To solve the object  =>
/*-----Use Shallow Copy => two type ----*/
//1.Object.assign()
//2. Object DEstructuring

//Example1: Object.assign()
let obj1 = {
  name: "Peter",
};
let user1 = Object.assign({}, obj1);
user1.name = "Bruce";
// console.log("Object is:", obj1); //{name: "Peter"}
// console.log("User is:", user1); //{name: "Bruce"}

//Example2 : Object Destructuring {...user2}
let obj2 = {
  name: "Peter",
};
let user2 = { ...obj2 };
user2.name = "Bruce";
// console.log("Object is:", obj2); //{name: "Peter"}
// console.log("User is:", user2); //{name: "Bruce"}

//Using shallow we cant  copy nested Object  => use  JSON.parse(JSON.stringify(obj3));
let obj3 = {
  name: "Peter",
  address: {
    city: "Noida",
  },
};
// let user3 = { ...obj3 };
// user3.address.city = "Bangalore";
// console.log("Object is:", obj3);
// console.log("User is:", user2);

let user3 = JSON.parse(JSON.stringify(obj3));
user3.address.city = "Bangalore";
// console.log("Object is:", obj3);
// console.log("User is:", user3);

// By using  JSON.parse(JSON.stringify(obj3));  => function wont work here
let obj4 = {
  name: "Peter",
  address: {
    city: "Noida",
  },
  getFunction: () => {
    return "all data is here";
  },
};
let user4 = JSON.parse(JSON.stringify(obj4));
user4.address.city = "Bangalore";
// console.log("Object is:", obj4);
// console.log("User is:", user4); // getFunction is not present here

/*--- for this we need to lodash ---*/
let user5 = _.cloneDeep(obj4);
user5.address.city = "Bangalore";
console.log("Using loadash Object is:", obj4);
console.log("Using loadash User is:", user5);
