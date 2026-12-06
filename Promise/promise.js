//Example1:
const promise = new Promise((resolve, reject) => {
  //   resoleve("Promise executed");
  //   reject("Promise rejected");
  setTimeout(() => {
    resolve("Promise Resolved");
  }, 2000);
  //   setTimeout(() => {
  //     console.log("Promise Resolved");
  //   }, 2000);
});
promise
  .then((result) => console.log("Resolved", result))
  .catch((error) => {
    console.log("Rejected", error);
  });

//Example2:
let a = 10;
let b = 20;
let c = 30;
const promiseEx = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(a + b + c);
  }, 2000);
});
promiseEx.then((result) => console.log(result));
