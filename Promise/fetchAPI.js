//Example1:
// const url = "https://dummyjson.com/products";
// const result = fetch(url);
// console.log(result); // Promise { <pending> }

//Example2:
// const url = "https://dummyjson.com/products";
// const result = fetch(url)
//   .then((response) => response.json())
//   .then((data) => console.log(data));

//Example 3:
async function fetchData() {
  const url = "https://dummyjson.com/products";
  const response = await fetch(url);
  const result = await response.json();
  console.log(result);
  //   return result;
}
// fetchData();
// console.log(fetchData());

//Example4:
async function getData() {
  const url = "https://dummyjson.com/products";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Http Error ${response.status}`);
    }
    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
getData();
