function great(){
    console.log("Hello World");
}

//greet();

function identity(name) {
    return name
}

console.log(identity("alice"));
console.log(identity("James"));


function add(a,b) {
    return a+b;
}
console.log(add(2, 3));

function square(a){
    return a**2
}
console.log(square(4))

//ASSIGNMENT: write a function that calculates area of a given circle given the radius.
//SOLUTIONS:

function area(radius){
    return Math.PI * Math.pow(radius, 2);
}

console.log(area(5));
// END OF ASSIGNMENT

//PRATICE

//AREA OF A CIRCLE
function area(radius){
    return Math.PI * radius**2;
}
console.log(area(7));

//CIRCUMFERENCE OF A CIRCLE 
function circumference(radius){
    return 2 * Math.PI * radius
}
console.log(circumference(5))

//AREA OF A RECTANGLE
function areaOfRec(w){
    return 1*w;
}
console.log(areaOfRec(4.5));

//AREA OF A TRIANGLE
function areaOfTri(b, h){
    return 0.5 * b * h ;
}
console.log(areaOfTri(8, 10));

//PYTHAGORAS THEOREM: Find the hypotenuse
function hypotenuse(a, b){
    return Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
} console.log(hypotenuse(12.5, 25));

// CALCULATE SIMPLE INTEREST (P,R,T)
function SI(p, r, t){
    return (p * r * t) / 100 ;
} console.log(SI(13000, 5, 5000));



//MAP & FILTER

let students = ["Adeshina", "Olasukanmi", "Elisha", "Peter", "Pelumi", "Peter"]

// let dev = students.map(student => `Dev ${student}`)
// console.log(dev)

// let greeting = students.map(morning => `Good morning ${morning}`);
// console.log(greeting)

// let name = students.filter(student => student.endsWith("a"));
// let length = students.filter(student => student.length > 6)
// console.log()
// console.log(name)

let fruits = ["Orange", "banana", "mango", "pear", "watermelon"]

let vegetables = ["Ugwu", "Waterleaf", "spinach", "Bitterleaf", "cabbage"]

let result = fruits.concat(vegetables);
console.log(result);
// let fruitName = fruits.filter(fruit => fruit.includes("o"))
// console.log(fruitName)

// let email = ["amaka@gmail.com", "adeshina@yahoo.com", "yenni@hotmail.com", "peru@gmail.com"]
// let emailName = email.filter(gmail => gmail.endsWith("@gmail.com")).map(each => each)
// console.log(emailName.toUpperClass());