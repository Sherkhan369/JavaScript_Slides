// Slides 12 to 20 
//Slide 12

// Number 
// loosely type don't declare type

const num = 40;

let str = 2.344;
str = "Hello";
console.log(str);

const num1 = 34;
const num2 = "34";

console.log("Add", num + num2);
console.log("Sub", num - num2);
console.log("Mul", num * num2);
console.log("Div", num / num2);

// Slide 13
// Numbers 
// operators + - * / % ++ --, ** , =, +=, -=, *=, ++, --
let a = 40;
a += 5;
a += 5;
a += 5;
a -= 5;
a++;
a--;
console.log(a);
let b = 10;
let c= 3;

console.log("Modulus", b % c); // remainder value 1

// Slide 14

const value1 = 10+5+6+15 *10;
const value2 = (10+5+6+15) *10;
console.log(value1);
console.log(value2);

// Slide 16
// implicit type conversion
// we not define type but js engine define type
const val1 = 5;
const val2 = "5";
console.log(val1 + val2);

let val3 = "Hello";
val3 += " World";
console.log(val3);

// Slide 17 
// Data Types 7 
// Primitive types - number, string, boolean, null, undefined, symbol(bigint)
// Non-primitive types - object, array, function
// typeof operator, (typeof value)

// Slide 18
// Primitive types

let MyString = "Hello World";
let MyNum = 100;
let MyBool = true;
let MyNull = null;
let MyUndef = undefined;
let MySymbol = Symbol("MySymbol");
let MyBigInt = 9007199254741991n; // n at the end

console.log(typeof MyString);
console.log(typeof MyNum);
console.log(typeof MyBool);
console.log(typeof MyNull); // bug in js
console.log(typeof MyUndef);
console.log(typeof MySymbol);
console.log(typeof MyBigInt);


// Slide 19
// Non-primitive types 
// Object, Array, Function

// array
const MyArr = [1,2,"Hello", true,null, undefined];

let myValue =  MyArr[2];
MyArr[1] = 100;
console.log(MyArr);
console.log(myValue);
console.log(MyArr[2]);
console.log(typeof MyArr);

let arr2 = ["HTML", "CSS", "JS", "React"];
arr2.push("Node"); // add new item at the end
arr2.unshift("Python"); // add new item at the start
arr2.pop(); // remove last item
arr2.shift(); // remove first item
arr2.slice(1,3)// copy array from index 1 to 3 but not include 3
arr2.splice(2,1, "Angular") // remove and add item
arr2.indexOf("JS") // find index of item
arr2.reverse()// reverse array
arr2.sort(); // sort array
arr2.concat(["Java", "C++"]) // merge two arrays
arr2.join(", ") // convert array to string
arr2.length // length of array
arr2[0] // access item
console.log(arr2);


// Slide 20
// object
// we use {} for object and we add multiple types of data
// key value pair
// key is string and value can be any data type
// nested object
const students = {
    name: "Sher khan",
    age: 25,
    isAdmin: true,
    courses: ["HTML", "CSS", "JS"],
    scrore: null,
    address: {
        country: "Pakistan",
        city: "Karachi"
    }
}
// access object data
console.log(typeof students);
console.log(students);
console.log(students.name);
console.log(students.age);
console.log(students.address.city);
console.log(students.courses[2]);
console.log(students["isAdmin"]);
// change data
students.name = "Ali";
students["scrore"] = 100;
students.address.city = "Lahore";
students.courses.push("React");
console.log(students);


// Slide 21
// function
// without funnction  if we want to write hello 5 times
console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");

// Slide 22
// with function can access multiple times and anywhere
// when we use , when we write mulituple times and if we use other place
function greet(){
    console.log("Hello from function");
}
greet();
greet();
greet();
greet();
greet();


// Slide 23
// function with parameters
// params when  declare/ define
// arguments when call/ invoke

function greetUser(name){
    console.log(`Hello ${name}`);
}
greetUser("Sher khan");
greetUser("Ali");
greetUser("Ahmed");

// Slide 24
// function with return
// default undefine, shortcuts, ignore after return

let walHeight = 50;

function calculateArea(value){
    return value * 2.54 // 1 inch = 2.54 cm
    console.log("Hello from function"); // unreachable code
}
calculateArea(100);

let walWigth = calculateArea(200);
let height = calculateArea(walHeight);

let dimension = [walWigth, height];
console.log(dimension);


// Slide 25
// function expression
// create a variable assign to function

function sum(a,b){
    return a + b;
}
let firstValue = sum(10,20);
let secondValue = sum(30,40);

let add = function(a, b){
    return a + b;
}
const values = [firstValue, secondValue, add(5,5)];
console.log(`final value ${values}`);

// Slide 26
// Arrow function ES6
// shorter syntax
// no need to write function keyword
// if one parameter no need to write ()
// if one line return no need to write return and {}
// always use const

const multiply = (a, b) => a*b;

const oneParam = a => a**2;
const noParam = () => "Hello World";

console.log(multiply(5,5));
console.log(oneParam(5));
console.log(noParam());