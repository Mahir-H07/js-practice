



const names = ["Mahir", "Hasan", "Arif", "Mahmud"];

const filtered = names.filter(name => name.startsWith("M"));

console.log(filtered); 





const numbers = [1, 2, 3, 4, 5, 6];
const event = numbers.filter(num => num % 2 === 0);

console.log(event); 






const users = [
  { name: "Mahir", age: 22 },
  { name: "Hasan", age: 17 },
  { name: "Arif", age: 19 },
];

const adults = users.filter(user => user.age >= 18);

console.log(adults);






const products = [
  { name: "Laptop", price: 70000 },
  { name: "Phone", price: 25000 },
  { name: "Tablet", price: 40000 },
  { name: "Watch", price: 8000 },
];

const filtered = products.filter(p => p.price >= 10000 && p.price <= 50000);

console.log(filtered);







const users = [
  { name: "Mahir", address: { city: "Dhaka" } },
  { name: "Hasan", address: { city: "Narsingdi" } },
  { name: "Arif", address: { city: "Sylhet" } },
];

const dhakaUsers = users.filter(user => user.address.city === "Dhaka");

console.log(dhakaUsers);

