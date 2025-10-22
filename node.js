



const fruits = ["apple", "banana", "cherry", "mango"];
const [first, ...rest] = fruits;

console.log(first); 
console.log(rest);  








function number() {
  return [25, 45];
}

const [x, y] = number();
console.log(x, y); 







function showUser([name, age, country]) {
  console.log(`Name: ${name}, Age: ${age}, Country: ${country}`);
}

const user = ["Mahir", 22, "Bangladesh"];
showUser(user); 







function getData() {
  return ["ok", 200, { user: "Mahir" }];
}

const [status, , data] = getData();

console.log(status); 
console.log(data.user); 








const matrix = [
  [1, 2, 3],
  [4, 5, 6],
];

const [[a, b], [c, d]] = matrix;

console.log(a, b, c, d); 







const arr = [10, 20, 30];
const [first, ...rest] = arr;
const [second, third] = rest;

console.log(first, second, third); 
