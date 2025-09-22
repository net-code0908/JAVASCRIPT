// // let check = confirm("Are you sure")

// // if(check === true) {
// //     alert("Thanks for banking with us")
// // }
// // else{
// //     alert("Welcome back!")
// // }

// setTimeout(() => {
//     document.querySelector("h1").style.color = "green";
// }, 5000)

// let count = 60

// setInterval(() => {
//     if (count === 0){
//         count = 0
//     }
//     else {
//         count--;
//     }

//     document.querySelector("h3").innerText = count;
//     if(count >= 30 && count < 46) {
//         document.querySelector("h3").style.color = "yellow"
//     }
//     else if(count < 30 && count >= 0) {
//         document.querySelector("h3").style.color = "red"
//     }
//     else if(count === 0) {
//         document.querySelector("h3").innerText = "Over"
//     }
// }, 1000)


// alert(window.screen.availWidth);
// alert(window.screen.availHeight);
// alert(window.screen.colorDepth);

// alert(location.href);
// alert(location.pathname);
// window.location.reload;


//LOCAL STORAGE

// ,

const user = [
    {id: 1, email: "a@gmail.com", name: "abiola"}
]

localStorage.setItem("user", JSON.stringify(user))

let result = JSON.parse(localStorage.getItem("user") || "[]")
console.log(result);

let input = document.getElementById('name');
let greet= document.getElementById('greet')
let btn = document.getElementById('save');

btn.addEventListener("click", function(){
    let value = input.value.trim();
    if(!value);
    localStorage.setItem("name", value);
    greet.textContent = `Nice to meet you ${value}`;
})

let saved_name = localStorage.getItem("name");
if(saved_name) {
    greet.textContent = `welcome back, ${saved_name}`;
    input.value = saved_name
}



