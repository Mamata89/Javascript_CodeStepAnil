// const loginPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve({ login: true, id: 100 });
//   }, 2000);
// });

// async function handleLoginPromise() {
//   const result = await loginPromise;
//   console.log(result);
// }
// handleLoginPromise();

const loginPromise = new Promise((resolve, reject) => {
  return setTimeout(() => {
    resolve({ login: true, id: 200 });
  }, 2000);
});

const tokenPromise = new Promise((resolve, reject) => {
  return setTimeout(() => {
    resolve({ token: "#$12&" });
  }, 1000);
});

async function handleLoginPromise() {
  const loginResult = await loginPromise;
  const tokenResult = await tokenPromise;
  console.log(loginResult, tokenResult);
}
handleLoginPromise();
