// Hoisting in Functiion Declaration

fruits(); // apple    => function called before Function Declartaion
function fruits() {
  console.log("apple");
}

//typeof function
console.log(typeof fruits); // function
console.log(fruits instanceof Object); // true
console.log(fruits instanceof Array); // false

// passing parameter as a defualt value

function defltVal(item, item2 = "No fruit") {
  console.log(item, item2);
}
defltVal("apple"); // apple No fruit

//Spread Operator

function fruitsSpread(...item) {
  console.log(item); // [ 'Apple', 'banana', 'orange', 'grapes' ]
  console.log(item[0]); // Apple
}
fruitsSpread("Apple", "banana", "orange", "grapes");

console.log(defltVal.length); // to check the lengh of parameter   => 1
