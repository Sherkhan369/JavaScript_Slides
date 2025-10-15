// Challenge 07

// create function fullName 
//accept two parameters firstName, lastName, 
// add together concate and return result in the upper case 
// invoke fullName and pass some values 
// log 
// change the order of arguments 
// refactor to object parameter 

function fullName(firstName, lastName){
    
    // return (firstName + " "+lastName).toUpperCase()
    // refactor
    return (`${firstName} ${lastName}`).toUpperCase()
}
// invoke and log
let result = fullName("Ahmed", "Khan");
// change order 
let result2 = fullName("Khan", "Ahmed") 
console.log(result);
console.log(result2);