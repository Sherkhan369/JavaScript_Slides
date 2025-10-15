// Slides 
// refernce vs value
// primetive data types are value 
// non-primetive are object, function, arry,
// primetive not change the orignal number 
let num = 10;
console.log(num);
let num2 = num;
console.log(num2);
num2 = 20
console.log(num2);
console.log(num);


// Slide 60
let data1= {
    name: "Sher khan",
    age: 25
}


let data2 = data1
console.log("first value",data1.name);
console.log("second value",data2.name);

// Slide 61, if change data2 value so data1 value automatically change
data2.name = "Ahmed";
console.log(data1);
console.log(data2);

// Slide 62 , 1 object pass in another object
// if change the new object so data1 value is orignal
let dataValue = {...data1}

dataValue.age = 20;

console.log(data1);
console.log(dataValue);

// Slide 63,
// null and undefine, both represent no value
//undefine javascript not find value for this
// variable without value
// missing function arguments
// missing object properties

let num1 = 20 + null;// null = 0

console.log(`number one ${num1}`);
let numm  = 10 + undefined; // undefine = 0
console.log(`number 2 ${numm}`); // NaN

// Slide 64
// truthy and falsy
//"",'', ``, 0, -0, null,NaN, undefine, false

let bool1 = true;
let bool2 = 5 > 3;

let bool3 = "text"
if(bool1){
    console.log("its work");
}

if(bool2){
    console.log("its work");
}

if(bool3){
    console.log("is true");
}else{
    console.log("false");
}

if(''){
    console.log("its work");
}else{
    console.log("its not work");
}

// Slides
//ternory operator
let value = 2 > 1;

if(value){
    console.log("true");
}else{
    console.log("false");
}

if(!value){
    console.log("true");
}else{
    console.log("false");
}

// now ternory operator

value ? console.log("value is true") : console.log("value is false");