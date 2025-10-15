// Date and time 
// math

const value1 = 2.33;

console.log(Math.floor(value1));// 2
console.log(Math.round(value1));// 3
console.log(Math.ceil(value1));// 3

const value2 = 81;
console.log(Math.sqrt(value2));// 9

// Date and time

const date = new Date();
console.log(date);
const month = date.getMonth();

const year = date.getFullYear();

const time = date.getTime()

console.log(`month ${month}`);
console.log(`year ${year}`);
console.log(`time ${time}`);