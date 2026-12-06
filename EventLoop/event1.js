console.log("Start");
setTimeout(() => {
  console.log("SetTimeOut Function");
}, 0);
Promise.resolve().then(() => {
  console.log("Promise");
});
console.log("End"); /* Start End  Promise SetTimeout Function*/
