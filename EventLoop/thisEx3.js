const userData = {
  username: "Mamata",
  age: 30,
  print: function () {
    setTimeout(function () {
      console.log(this.username); // undefined
    }, 0);
  },
  //   print: function () {
  //     setTimeout(() => {
  //       console.log(this.username);  //Mamata
  //     }, 0);
  //   },
};
userData.print(); // Mamata
