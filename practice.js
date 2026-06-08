// Asigning variables
let firstName = "Dèdomon"; // Characters
let age1 = 54; // Integers 


// displaying output on the screen
console.log("My name is " + firstName);
console.log("I am " + age1 + " years old");


// Using mathematical signs
let a = 10;
let b = 5;

console.log("Addition: " + (a + b));
console.log("Substraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));

// Using if (condition)
let age = 15;

if (age >= 18) {
    console.log("You are an adult");
    } else {
        console.log("You are a minor");
    }

// Defining a loop
for (let i = 1; i <= 10; i++) {
    console.log("Line number " + i);
}

// Defining a function
function greet(name){
    console.log("Hello " + name + "! Welcome to Javascript!");
}

greet("John");
greet("Mary");
greet("Peter");

// Building an array of items

let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

for (let i = 0; i < fruits.length; i++) {
    console.log("Fruit number " + i + " is " + fruits[i]);
  }

  // Add a fruit to the end
  fruits.push("Pinapple");
  console.log("After adding:", fruits)

  // Remove the last fruit
  fruits.pop();
  console.log("After removing:", fruits);

  //How many fruits do we have?
  console.log("Total fruits:", fruits.length);

// Definig an object
  let person = {
    firstName: "Dèdomon",
    lastName: "CAKPOSSE",
    age: 54, 
    city: "Abomey-Calavi"
  };

  console.log(person.firstName);
  console.log(person.lastName);
  console.log(person.age);
  console.log(person.city);

// Using an array of objects
  let students = [
    { name: "John", age: 20, grade: "A"},
    { name: "Mary", age: 22, grade: "B"},
    { name: "Peter", age: 21, grade: "C"}
  ];
  
  for (let i = 0; i < students.length; i++) {
    console.log(students[i].name + " is " + students[i].age + " years old and got grade " + students[i].grade);
  }

  for (let i = 0; i < students.length; i++) {
    if (students[i].grade === "A") {
    console.log(students[i].name + " is an excellent student!");
  } else if (students[i].grade === "B") {
    console.log(students[i].name + " is a good student!");
  } else {
    console.log(students[i].name + " needs to work harder.");
  }
}
