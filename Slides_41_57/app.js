// String methods and propertiese
// Slide 42

let text = "Hello World";

let lght = text.length;
console.log(lght);

console.log(text.toLowerCase());
console.log(text.toUpperCase());
console.log(text.charAt(0));
console.log(text.charAt(2));
console.log(text.trim());
console.log(text.trim().toLowerCase());
console.log(text.charAt(text.length-1));
console.log(text.indexOf("o"));

console.log(text.startsWith("Hi"));
console.log(text.startsWith("Hello"));

console.log(text.includes("ll"));
console.log(text.slice(0,2));
console.log(text.slice(-3));


let arry = ["apple","orange","lemon"];
let add = "banana"
let newArry = [];

for(i =0; i < arry.length; i++){
    console.log(arry[i]);
    let all = `${arry[i]} and ${add}`;
    newArry.push(all)

}

console.log(arry);
console.log(newArry);


// function, return, arry

let gas = [20, 50,100, 200];
let food = [150, 300, 100];

function totalSum(ary){
    let count = 0;

    for(i = 0; i < ary.length; i++){
        count += ary[i]
    }

    return count;
}

let gasTotal = totalSum(gas)
let foodTotal = totalSum(food)
let randomTotal = totalSum([10,20,30]);

console.log({
    gas: gasTotal,
    food: foodTotal,
    random: randomTotal
});

let all = `${gasTotal+ foodTotal+ randomTotal}`;
console.log(all);