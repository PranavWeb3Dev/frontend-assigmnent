//Assignment 1

let numbers = [2, 4, 6, 8, 10, 12];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i] * numbers[i]);
}

//Assignment 2
let prices = [500, 1200, 999, 2500, 750];

calculateDiscount = (price) => {
  let discount = 0.15 * price;
  let discountedPrice = price - discount;
  return discountedPrice;
};

for (let i = 0; i < prices.length; i++) {
  console.log(
    `Discounted Price after discount is : ${calculateDiscount(prices[i])}`,
  );
}

//Assignment 3

let users = [
  { name: "Aman", age: 16 },
  { name: "Priya", age: 22 },
  { name: "Rahul", age: 18 },
  { name: "Neha", age: 14 },
  { name: "Karan", age: 27 },
];

users.forEach((user) => {
  if (user.age >= 18) {
    console.log(user.name);
  }
});

//Assignment 4

let employees = [
  { name: "Aman", salary: 50000 },
  { name: "Priya", salary: 75000 },
  { name: "Rahul", salary: 62000 },
  { name: "Neha", salary: 48000 },
  { name: "Karan", salary: 90000 },
];

function calculateNetSalary(name, salary) {
  let pf = 0.05 * salary;
  let tds = 0.1 * salary;
  let netSalary = salary - tds - pf;
  return `${name} has credited with Rs${netSalary}`;
}

employees.forEach((employee) => {
  console.log(calculateNetSalary(employee.name, employee.salary));
});

//Assignment 5
let usersSecond = [
  { name: "Aman", age: 16 },
  { name: "Priya", age: 22 },
  { name: "Rahul", age: 18 },
  { name: "Neha", age: 14 },
  { name: "Karan", age: 27 },
  { name: "Simran", age: 31 },
  { name: "Vikram", age: 45 },
  { name: "Riya", age: 19 },
];

//Total users

let totalUsers = usersSecond.length;

console.log(`Total users is ${totalUsers}`);

//Number of Adulats

let totalAdulats = 0;
let totalMinors = 0;

for (let i = 0; i < usersSecond.length; i++) {
  if (usersSecond[i].age >= 18) {
    totalAdulats++;
  } else {
    totalMinors++;
  }
}

console.log(
  `Total Adulats are : ${totalAdulats} and Total minors are : ${totalMinors}`,
);

//oldest Person

let olderPersonAge = 0;
let olderPersonName = "";

for (let i = 0; i < usersSecond.length; i++) {
  if (usersSecond[i].age > olderPersonAge) {
    olderPersonAge = usersSecond[i].age;
    olderPersonName = usersSecond[i].name;
  }
}

console.log(
  `${olderPersonName} is the oldest person having a age of ${olderPersonAge}`,
);

//Avg Age of the all Users
let totalAge = 0;

for (let i = 0; i < usersSecond.length; i++) {
  totalAge = usersSecond[i].age + totalAge;
}

let avgAge = totalAge / usersSecond.length;

console.log(`The average age is ${avgAge}`);
