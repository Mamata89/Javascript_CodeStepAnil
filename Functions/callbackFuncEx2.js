//Mostly callback functions will be predefined functions

let data = [1, 2, 3, 4, 5];
data.forEach((item) => {
  console.log(item); // 1 2 3 4 5
});

const arrayCallback = (item) => {
  console.log(item);
};
data.forEach(arrayCallback);

// For Api calls
function makeApiCall(callback) {
  setTimeout(() => {
    const user = {
      name: "Anil ",
      channel: "Code Step by step",
    };
    callback(user);
  }, 1000);
}

function handleData(user) {
  console.log(user); //{ name: 'Anil ', channel: 'Code Step by step' }
}
makeApiCall(handleData);
