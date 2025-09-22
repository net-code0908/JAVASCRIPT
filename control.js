// // //do while loop
// // let line = 1

// // do{
// //     console.log("I will be a great developer");
// //     line++;
// // } while(line <= 10)

// // //for of loop (loop through an array)

// // let boutique = [
// //     {name:"jeans", price:"3000", color:"black"}
// //     {name:"jacket", price:"", color:"",}
// //     {name:"" price:"" color:""}
// // ]


// // for (let each of boutique) {
// //     consokle.log(each)
// // }

// // //for in loop (loop through an object)
// // let movie = {
// //     title: "f1",
// //     year: "2025",
// //     genre: "sport, Action, Thriller",
// //     rating: 9
// // }
// //  for (let each in movie) {
// //     console.log(each + "-" + movie[each]);
// //  }

//  for (i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i)
//     }
//  }

//  let guessedNumber = Math.floor(Math.random() * 20) +1;
//  let guess;
//  let attempt = 0;
//  let maxAttempts = 5;

//  while(guess != guessedNumber && attempt < maxAttempts){
//     guess = Number(prompt("Guess number from 1 to 20"));
//     attempt++;

//     if (guess === guessedNumber) {
//         alert("congratulations, the number is correct");
//         break;
//     }   
//     else{
//         alert(`Incorrect, try again! you have ${maxAttempts - attempt}$ +  atempts left` );
//     }
//     if (guess !== guessedNumber && attempt === maxAttempts){
//         alert("Sorry, you have used all your attempts. the correct number is" + guessedNumber)
//     }
//  }

//ATM SIMULATION
let pin = 1234;
let enterpin = prompt("enter your pin");

if (Number(enterpin) === pin) {
    alert("welcome to your account")

    let balance = 50000000;
    let option = prompt("choose a
        n option: \n1. Check Balance \n2. Deposit Cash \n3. Withdraw Cash");
    
    if (option === "1") {
        alert(`your balance is $${balance}`);
    }
    else if (option === "2") {
        let deposit = Number(prompt("Enter amount to deposit"));
        balance += deposit;
        alert(`You have successfully deposited $${deposit}. Your new balance is $${balance}`);
    }
    
    else if (option === "3") {
        let withdraw = Number(prompt("Enter amount to withdraw"));
        if (withdraw <= balance){
        balance -= withdraw;
        alert(`You have successfully withdrawn $${withdraw}. Your new balance is $${balance}`);
        }
        else {
            alert("Insufficient balance");
        }
    }
    else {
        alert("invalid option");
    }
}
else {
    alert("Incorrect pin;")
}