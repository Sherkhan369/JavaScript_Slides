// sum up all student score with reduce
// divided by the length of the arry
//assign to averageScore variable and log

// survey list favorite subject with reduce
// find which subject reapet one or more
// assign to survey and log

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
        favoriteSubject: "English"

    },
    {
        id: 5,
        name: "Sher khan",
        score: 98,
        favoriteSubject: "Math"

    },
]

// sum of all score and average
const allScore =  students.reduce(function(sumScore, current){

    sumScore += current.score;

    return sumScore
},0);

const averageScore = allScore/students.length;
console.log(averageScore);

// find reapeted subject
const survey = students.reduce(function(subject, current){

    subject[current.favoriteSubject] = (subject[current.favoriteSubject] || 0)+1;

    return subject;
}, {});
console.log(survey);