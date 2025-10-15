//Higher order function - accecpt another function as in argument
// or return another function as a result
//Callback function passed to another function as in argument
// and execute inside that function

function greet(name){
    const age = 20;
    console.log(`My name is ${name} and ${age} years old`);
}

console.log(greet("Ali"));

function morning(){
    return `Good morning `
}

function call(cb,name){
    console.log(`${cb()} ${name}`);
}

console.log(call(morning, "Ali"));