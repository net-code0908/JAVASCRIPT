// let age = 21

// console.log(age == 18)
// console.log(age === 18)
// console.log(age > 18)
// console.log(age >= 18)
// console.log(age < 20)
// console.log(age <= 18)
// console.log(age != 19)

// if(age >= 21) {
//  console.log("You are not old enough")
// } else {
//     console.log("you can enter")
// }

// LOGICAL STATEMENT

let score = 85

if(score >=90){
    console.log("A")
} 
else if(score < 90 && score >=85){
    console.log("B")
}
else if(score < 85 && score >=65){
    console.log("C")
}
else if(score < 65 && score >=50){
    console.log("D")
}
else{
     console.log("F")
}

let number = 4

if(number % 2 === 0){
    console.log( "This is an even number")
}
else{
    console.log("This is an odd number")
}

let year = 18
let hasTicket = true
if (year >= 18 && hasTicket){
    console.log("You are qualified to enter")
}
else {
    console.log("you are not qualified to enter")
}

// SWITCH STATEMENTS

let menu = 3

switch(menu){
    case 1:
        console.log("chickwizz")
        break;
    case 2:
        console.log("burger");
        break;
    case 3:
        console.log("Fried rice and asun");
        break;
}

let day = 2

switch(day){
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday");
        break;
    case 4:
        console.log("wednessday");
        break;
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
}