//  Slides 1 to 10
// Slide 1:
//Slide 2:
document.writeln("Hello World");
alert("Hello World");
console.log("Hello World");


//Slide 3:
// comments in js
/* multi line comments
multi line comments

console.log("Hello javaScript");
console.log("Hello javaScript");
console.log("Hello javaScript");
console.log("Hello javaScript");
*/
console.log("Hello JavaScript");

//Slide 4:
// variables in js; var, let, const
// variable most basic building block of js
// store, access, modify value

// some code. if write 5 times then write 5 times
console.log("Hello World");
console.log("Hello World");
console.log("Hello World");
console.log("Hello World");
console.log("Hello World");

//Slide 5:
// instead of writing 5 times we can use variable its so simple
let message = "Hello World";
console.log(message);
console.log(message);
console.log(message);
console.log(message);
console.log(message);

//Slide 7:
// var, let, const
// var - old way of re-assign and redeclare
var names = "John";
var names = "Doe"; // re-declare
names = "Smith"; // re-assign
console.log(names);
// let - re-assign but not re-declare
let age = 30;
// let age = 31; // re-declare error
age = 31; // re-assign
console.log(age);
// const - cannot re-assign and re-declare
const birthYear = 2001;
// const birthYear = 2002; // re-declare error
// birthYear = 2002; // re-assign error
console.log(birthYear);

//Slide 8: Chellenge
// create   first name, last name  variables, 
//assign your first and last name to them,
// create address variable and assign main street value to it
// re-assign address to "first street" later
// console all values in console
let firstName = "Sher";
let lastName = "Khan";
let address = "Main Street";
address = "First Street";
console.log(firstName);
console.log(lastName);
console.log(address);

//Slide 9:
// Quotions in js
// single quotes
let singleQuote = 'Hello World';
// double quotes
let doubleQuote = "Hello World";
// backticks
let backtickQuote = `Hello World`;

//Slide 10:
// string concatenation
let greeting = "Hello";
let myName = "Sher Khan";
let fullName = greeting + " " + myName;
console.log(fullName);
console.log(`${greeting} ${myName}`);