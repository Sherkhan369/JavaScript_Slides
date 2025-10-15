// setup 5 student arry 
// add role, student, property to each oject using map method 
// assign to updateStudent variable and log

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

const updateStudent = students.map(function(student){
    return {
        ...student,
        role: "Student"
    }
});
console.log(updateStudent);
