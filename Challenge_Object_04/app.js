//------Challenge 04-------//

// create car object
// add make, model, year and colors [array of colors], hybrid [boolean] key
// add two methods drive and stop
// in the function body setup log with random text
// log make
// first color
// invoke both methods

let car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020,
    colors: ["Red", "Blue", "Green"],
    hybrid: true,
    drive: function(){
        console.log("The car is now driving.");
    },
    stop: function(){
        console.log("The car has stopped.");
    }
}
console.log(car.make);
console.log(car.colors[0]);
car.drive();
car.stop();
