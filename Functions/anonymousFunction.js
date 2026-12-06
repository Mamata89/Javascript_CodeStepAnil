/*----Anonyous Function -----*/
const add = function () {
  return "hiii";
};
console.log(add()); // hiii

//Callback function is mainly in anonymous function

function operation(callBackFun) {
  console.log(callBackFun(2, 3));
}
function addInfo(a, b) {
  return a + b;
}
operation(addInfo); // 5

//when w ewant pass a function as a parameter

function operationFunc(callBAckFunc) {
  return callBAckFunc(3, 4);
}
const additiom = function (a, b) {
  return a + b;
};
const subtraction = function (a, b) {
  return a - b;
};
console.log(operationFunc(additiom)); // 7
console.log(operationFunc(subtraction)); // -1
