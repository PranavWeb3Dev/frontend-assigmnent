//Assignment Number One

// Shop List Array
let shoppingList = [
  "Milk",
  "Eggs",
  "Bread",
  ["Apples", "Bananas", "Oranges"],
  ["Potatoes", "Tomatoes", "Onions"],
];

// Fetch the first Element in the grocery items list.
let firstItem = shoppingList[0];
console.log(`${firstItem} fetched from the grocery items`);

//Add "Carrots" to the end of the grocery items list. Log the updated grocery items list
shoppingList[4].push("Carrots");

console.log(
  `Added the new item carrots in the grocery items the updated list is having : ${shoppingList}`,
);

//Remove the last item from the grocery items list
console.log(
  `The list items before removing the last Element from the shoppingList ${shoppingList}`,
);

shoppingList[shoppingList.length - 1].pop();

console.log(
  `Shopping List after removing the last item from the list ${shoppingList}`,
);

//Remove "Tomatoes" and "Onions" from the grocery items list, and add "Cucumbers" and "Bell Peppers" in their place

shoppingList[4].splice(1, 2, "Cucumbers", "Bell Peppers");

console.log(shoppingList);

//Assignment Number 2
let student = {
  name: "Amit",
  age: 20,
  grade: "A",
  address: {
    street: "123 Main St",
    city: "Anytown",
    country: "India",
  },
};

//Fetch the student's name.

let studentName = student.name;
console.log(`The Student name is ${studentName}`);

//Add a new property phone with the value "123-456-7890" to the student object. Log the updated student object.

student.phone = "123-456-7890";
console.log(`${studentName} your info has updated please confirm :`, student);

//Remove the grade property from the student object. Log the updated student object before and after the removal

delete student.grade;
console.log("Updated Student Info after removing grade", student);

//modify the student's age to 21. Log the updated student object.
student.age = 21;
console.log("Updated Age of the student is", student.age);

// Assignment Number 3 Conditionals assignment
//takes a number as input and returns "Positive" if the number is greater than 0, "Negative" if it's less than 0, and "Zero" if it's equal to 0.

// positive Number

let number = 20;

if (number > 0) {
  console.log(`${number} is Positive Number`);
} else if (number < 0) {
  console.log(`${number} is Negative Number`);
} else {
  console.log(`It is Zero Number`);
}

// Zero as a Number

number = 0;

if (number > 0) {
  console.log(`${number} is Positive Number`);
} else if (number < 0) {
  console.log(`${number} is Negative Number`);
} else {
  console.log(`It is Zero Number`);
}

//Negative Number

number = -2;

if (number > 0) {
  console.log(`${number} is Positive Number`);
} else if (number < 0) {
  console.log(`${number} is Negative Number`);
} else {
  console.log(`It is Zero Number`);
}

// evaluates a student's grade based on their score. The program should output "A" if the score is between 90 and 100, "B" if it's between 80 and 89, "C" if it's between 70 and 79, "D" if it's between 60 and 69, and "F" if it's below 60

let marks = 95;

if (marks >= 90 && marks <= 100) {
  console.log(`Congratulations!!!! you got "A" grade`);
} else if (marks >= 80 && marks <= 89) {
  console.log(`Congratulations!!!! you got "B" grade`);
} else if (marks >= 70 && marks <= 79) {
  console.log(`Congratulations!!!! you got "C" grade`);
} else if (marks >= 60 && marks <= 69) {
  console.log(`Congratulations!!!! you got "D" grade`);
} else if (marks >= 40 && marks <= 59) {
  console.log(`Congratulations!!!! you got "F" grade`);
} else {
  console.log(`Sorry!!! Better Luck Next Time`);
}

//takes a string as input and returns "Truthy" if the string is not empty, "Falsy" otherwise

let isString = prompt("Add the String");
console.log(typeof isString == "string");
if (typeof isString === "string" && isString.trim() != "") {
  console.log("String is Truthy");
} else {
  console.log("String is Empty and falsy");
}
