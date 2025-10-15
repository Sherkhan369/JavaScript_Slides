// slides

// conditional statements
// if, else if, else, switch
// <, >, <=, >=, ==, ===, !=, !==
// &&, ||, !

// Slide 28
let value1 = 10 > 5;
const value2 = 10 < 5;

if(value1){
    console.log(`ten is greater than five`);
}else{
    console.log(`ten is not greater than five`);
}

// Slide 29
let num = 15;
let num2 = 15;

if(num > num2){
    console.log("num is greater than num2");
}else if(num <= num2){
    console.log("num is equal to num2");
}else{
    console.log("num is less than num2");
}

// Slide 30, !=
let text = false;
if(!text){
    console.log("text is true");
}

// Slide 31, logical operators, ||, &&

let myName = "Sher khan";
let age = 25;

// OR  || operator if any one condition is true then the whole condition is true
if(myName === "Sher" || age === 25){
    console.log("condition is true");
}else{
    console.log("condition is false");
}

// Slide 32,
// AND && operator if both conditions are true then the whole condition is true
if(myName === "Sher khan" && age === 25){
    console.log("condition is true");
}else{
    console.log("condition is false");
}


// Slide 33, switch case
let dice = 3;

if (dice === 1) {
    console.log("you got one");
}else if (dice === 2) {
    console.log("you got two");
}else if (dice > 2 && dice <= 6) {
    console.log("you got three");
}else{
    console.log("you did not roll the dice");
}


// Slide 35, switch case
switch (dice){
    case 1:
    console.log("you got one");
    break;
    case 2:
        console.log("you got two");
    break;
    case 3:
        console.log("you got three");
    break;
    default:
        console.log("you did not roll the dice");
}