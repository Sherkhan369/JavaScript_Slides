//------Challenge 06-------//

// create two object person1 and person2
// setupt name , age (15-25) status (resident , tourist) keys
// setup if else condition where age is bigger than 18 and status must be equal to resident
// test with both objects

let person1 ={
    name: "Alice",
    age: 20,
    status: "resident"
}

let person2 ={
    name: "ali",
    age: 17,
    status: "tourist"
}

if(person1.age > 18 && person1.status === "resident"){
    console.log(`${person1.name} is allowed to enter.`);
}

if(person2.age > 18 && person2.status === "resident"){
    console.log(`${person2.name} is allowed to enter.`);
}else{
    console.log(`${person2.name} is not allowed to enter.`);
}