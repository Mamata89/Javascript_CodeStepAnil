const getUser = () => {
  return "Peter";
};
const users = ["Anil", "Sam", "Bhasker", "Sidhu"];
const [x1, x2, ...x3] = users;
// console.log(x1, x2, x3); // Anil Sam [ 'Bhasker', 'Sidhu' ]

const func = ["Anil", "Sam", "Bhasker", "Sidhu", getUser];
const [a1, a2, a3, a4, a5] = func;
console.log(a1, a2, a3, a4, a5); //Anil Sam Bhasker Sidhu [Function: getUser]

console.log(a1, a2, a3, a4, a5()); //Anil Sam Bhasker Sidhu Peter

const UserObj = {
  name: "Anil Sidhu",
  age: 30,
  city: "nodia",
  getCountry: () => {
    return `India`;
  },
};
const { age } = UserObj;
console.log(age); // 30

const { name, ...othersUser } = UserObj;
console.log(othersUser); // { age: 30, city: 'nodia' }

const { getCountry } = UserObj;
console.log(getCountry); // [Function: getCountry]
console.log(getCountry()); //India
