// ========Challenge 05 function========

// create calculateTotal function
// add two parameters subtotal and tax
// return sum of parameters
// create 3 vars order1, order2, order3
//call calculateResult, pass in some values and assign to each var
// log each variable
// refactor calculateTotal to function expression

function calculateTotal(subtotal, tax){

    return subtotal + tax;
}
var order1 = calculateTotal(10, 20);
var order2 = calculateTotal(20, 30);
var order3 = calculateTotal(30, 40);

console.log(order1);
console.log(order2);
console.log(order3);

//refactor to function expression
var calculateTotal = function(subtotal, tax){
    return subtotal + tax;
}
