// Slides 70
// Local vs global scope variable
// any variable outside code of block {} is said to in global scope
//cane be access anywhere in the program

let  value = 10; // access anywhere 
value =20;

function block(){
    console.log(`the value in function ${value}`);
    value = 5;
function inner(){
    value = "in the inner function";
    console.log(`${value} value`);
}  
inner()  
}

block();
console.log(`The value is ${value}`);

// if block

if(true){
    console.log(`if block ${value}`);
    value = 15;
}

console.log(`the vaue after if block ${value}`);


// local scope
// can not be access from outside code of block
//if not var

let text = "javascript";

function local(){
    const text ="Python";
    const value2 =30;
}
// console.log(value2);// error value2 is not define
local()
if(true){
    const text = "HTML"
    var value3 = 40;
}
console.log(value3);
console.log(text);


// Variable lookup

let global = 5;

function sum(num1, num2){
    let add = num1 + num2 + global;
    return add;
}

console.log(sum(10,5));

function add(num1, num2){
    let global = 2;
    let result = num1 +num2+global
    return result
}
console.log(add(3,4));

const globalNum = 3;

function global2(num1, num2){
    const globalNum = 1;
    const result = num1 + num2 + global;
 function multiply(){
    const multiply = result * globalNum;
    console.log(multiply);
 } 

 multiply()
 return result;
}

console.log(global2(2,2));


const globalNo = 4;

function globalValue(num1, num2){
    const globalNo = 1;
    const result = num1 + num2 + globalNo;
 function multiply(){
    const globalNo = 0
    const multiply = result * globalNo;
    console.log(multiply);
 } 

 multiply()
 return result;
}

console.log(globalValue(2,2));