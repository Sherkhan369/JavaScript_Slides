//Powerfull arry methods
//ForEach, filter, map, reduce, find
//iterate over arry no for loop required
//accept callback function as in argument calls back  against each items in aarry
// refernce item in the callback parameter

let ary = [1,2,3,4,5,6];

// for(i= 0; i < ary.length ; i++){
//     console.log(ary[i]);
// }; 

// now forEach

ary.forEach(function(item){
    console.log(item);
})

let people =[
    {
        name: "Alam",
        age: 24,
        position: "Web developer"
    },
    {
        name: "Ali",
        age: 28,
        position: "SEO"
    },
    {
        name: "Ameen",
        age: 25,
        position: "DevOps"
    }
]

people.forEach(function(person){
    console.log(person.position.toUpperCase());
})

// map
//does return a new arry
// does not change the size of orignal arry
//use value from orignal arry when making new one

const result = people.map(function(person){
    console.log(person);
    return  person.position
})

console.log(result);

const result2 = people.map(function(person){

    return person.age + 20;
})
console.log(result2);

let result3 = people.map(function(person){
    console.log(person);
    return{
        names: person.name.toUpperCase(),
        ages: person.age+20,
        positions: person.position +" "+ "Epert"
    }
})

console.log(result3);

// filter
//does return a new arry
//can manipulate the size of new arry
//return base on condition

const filterOut = people.filter(function(person){

    return person.age > 24;
})
console.log(filterOut);

// find
// return a single instance - in this case object
// return first match, if not match undefine 
// great for getting unique value

let peoples =[
    {
        name: "Alam",
        age: 24,
        position: "Web developer",
        id: 1,
        score: 70
    },
    {
        name: "Ali",
        age: 28,
        position: "SEO",
        id: 1,
        score: 68
    },
    {
        name: "Ameen",
        age: 25,
        position: "DevOps",
        id: 3,
        score: 90
    }
]

const result4 = peoples.find(function(uniqe){
    return uniqe.id ===2;
});

console.log(result4);


console.log("----------------------------------");
// reduce
// reduce to a single value , number, arry , object
//1 parameter (acc) total of all calculation
// 2 paramter (current) current iteration/value
// 3 parameter (index) index number,
// 4 parameter (arry) return arry

const total = peoples.reduce(function(acc, curr){

    console.log(acc);
    console.log(curr);

    return acc;
},0)

console.log(total);

const results = peoples.reduce(function(acc, cur){

    console.log(acc);
    console.log(cur);
    acc += cur.score;

    return acc
},0);

console.log(results);