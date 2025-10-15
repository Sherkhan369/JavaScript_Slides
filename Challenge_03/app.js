// Challenge 03 JavaScript

// create score1, score2, score3 variables and assign values
// calculate totalScore and averageScore and assign them to the variables
// log totalScore and averageScore to the console

// create plates variable and assign 20
// create people variable and assign 7
// calculate remaining Plates and assign to the variable
// add one to remaining Plates 
// create message variable and assign "There are X plates available" - string concatination
// log message to the console

let score1 = 85;
let score2 = 90;
let score3 = 78;
let totalScore = score1 + score2 + score3;
let averageScore = totalScore / 3;
console.log("Total Score: " + totalScore);
console.log("Average Score: " + averageScore);

let plates = 20;
let people = 7;
let remainingPlates = plates - people;
remainingPlates += 1;
let message = `There are ${remainingPlates} plates available`;
console.log(message);