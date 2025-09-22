// // // // // let heading = document.getElementById("heading")
// // // // // heading.textContent = "Hello World";
// // // // // heading.style.color = "red"

// // // // document.getElementById("btn").onclick = function() {
// // // //     document.getElementById("heading").textContent = "Hello World";
// // // //     document.getElementById("heading").style.color = "red";
// // // // }

// // // let btn = document.getElementById("btn");

// // // btn.addEventListener("click", function(){
// // //     let heading = document.getElementById("heading");
// // //     heading.textContent = "Hello World";
// // //     heading.style.color = "red"
// // // })

// // let menu = document.querySelector(".btn");

// // menu.addEventListener("click", function() {
// //     let navLinks = document.getElementById("nav-links");

// //     if(navLinks.style.display === "none"){
// //         navLinks.style.display = "block";
// //     }
// //     else{
// //         navLinks.style.display = "none";
// //     }
// // })

// // document.getElementById("btn-mode").onclick = function(){
// //     let body = document.querySelector("body");
// //     if (Body.style.backgroundColor === "white"){
// //         Body.style.backgroundcColor = "black";
// //         body.style.color = "white"
// //     }
// //     else{
// //         body.style.backgroundColor = "white";
// //         body.style.color = "black";
// //     }
// // };

// let index = 0;
// let images = document.querySelectorAll('img')

// document.getElementById("next").onclick = function() {
//     index = (index + 1) % images.length;
//     images.src = images [index].src;
// }
// document.getElementById("prev").onclick = function() {
//     index = (index - 1 + images.lenght) % images.length;
    
// }

let form = document.getElementById("login")
let message = document.getElementById("message")

let view = document.querySelector(".view")
let close = document.querySelector(".close")

view.addEventListener("click", function(){
        document.getElementById("password").setAttribute('type', 'text')
        view.style.display = "none"
        close.style.display = "block"
    
})

close.addEventListener("click", function(){
        document.getElementById("password").setAttribute('type', 'password')
        view.style.display = "block"
        close.style.display = "none"
})

form.addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" && password === "") {
        message.textContent = "Invalid Credentials, please fill all fields!"
        message.style.color = "red"
    }
    else{
        message.textContent = "Login Successfull"
        message.style.color = "green"
    }

})


