/*----Synchronous ----*/
const synchLoginPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve({ login: true, name: "Arjun" });
  });
});
// console.log(synchLoginPromise); //Promise { <pending> }

/*----Asynchronous -----*/
const asyncLoginPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve({ login: true, name: "Arjun" });
  }, 1000);
});
asyncLoginPromise.then((result) => console.log(result)); // { login: true, name: 'Arjun' }
