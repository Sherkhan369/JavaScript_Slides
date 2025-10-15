// filter arry and return only score >= 80
// assign to highestScore variable and log

let students = [
    {
        id: 1,
        name: "Ahmed",
        score: 89,
        favoriteSubject: "Math"

    },
    {
        id: 2,
        name: "Hamad",
        score: 80,
        favoriteSubject: "English"

    },
    {
        id: 3,
        name: "Ahmed",
        score: 70,
        favoriteSubject: "Urdu"

    },
    {
        id: 4,
        name: "Ali",
        score: 75,
        favoriteSubject: "Science"

    },
    {
        id: 5,
        name: "Sher khan",
        score: 98,
        favoriteSubject: "Math"

    },
]

const highestScore = students.filter(function(highScore){

    return highScore.score >= 80;
});

console.log(highestScore);


// find specific id in arry
// assign to specificId variable and log

const specificId = students.find(function(uniqueId){

    return uniqueId.id === 3;
})

console.log(specificId);