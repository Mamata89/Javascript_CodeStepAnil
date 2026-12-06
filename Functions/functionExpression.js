/* ---Function Expression------*/

func(); // Hoisting is possoble in functio declaration
function func() {
  console.log("Hoisting is possoble in functio declaration");
}

// fruitExporession("apple");    => hoistimg is not possibel here in function expression   => function declaration itz ok
let fruitExporession = function fruit(item) {
  console.log(item);
};
fruitExporession("apple"); // apple
