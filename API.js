// const chuckJokes =  () => {
//     try{
//         const response = await fetch("https://api.chucknorris.io/jokes/random")
//         const data = await response.json()
//         result = data.value;

//         let message = document.getElementById("message");
//         message.textContent =result;
//     }
//     catch(error){
//         console.error("Error fetching data",error)
//     }
// }
// chuckJokes();

// let message = document.getElementById("message")

// fetch("https://api.chucknorris.io/jokes/random")
// .then(response => response.json())
// .then(data => {
//     message.textContent = data.value
// })
// .catch(error => console.error("Error fetching API", error))
// }

// chuckJokes()

// let btn = document.getElementById("fetchDog")
// let img = document.getElementById("dog")
// btn.addEventListener("click", async()=> {
//     try{
//         const response = await fetch("https://dog.ceo/api/breeds/image/random")
//         const data = await response.json()
//         const result = data.message

//         img.src = result;
//     }
//     catch(error){
//         console.error("Error fetching dog image", error)
//     }
//})


// async function fetchUsers(){
//     try{
//         const response = await fetch("https://randomuser.me/api/?results=10");
//         const data = await response.json();
//         const user = data.results;
//         // console.log(data.results);
//         let h4 = document.createElement

//         users.forEach(user => {
//             document.getElementById("users").innerHTML += `
//             <img src="${user.picture.large}" alt="">
//             <h4>${user.name.title}. ${user.name.first} ${user.name.last}</h4>
//             `
//         })
//     }
//     catch(error) {
//         console.error("Error fetching users", error)
//     }
// }

// fetchUsers();

// let btn1 = document.querySelector('#btn');
// let joke = document.querySelector('#joke');

// btn1.addEventListener("click", async () => {
//     try {
//         const response = await fetch("https://dad-jokes-by-api-ninjas.p.rapidapi.com/v1/dadjokes", {
//             method: "GET",
//             headers: {
//                 "X-rapidAPI-Key": "4d44df8b50msh296e713896c6abbp101058jsn4a378ee353ad",
//                 "X-rapidAPI-Host": "dad-jokes-by-api-ninjas.p.rapidapi.com"
//             }
//         })
//         const data = await response.json();
//         // console.log(data[0].joke)
//         joke.textContent = data[0].joke
//     }
//     catch(error) {
//         console.error("Error fetching jokes", error)
//     }
// })


// const access = {
//     method: "GET",
//     headers: {
//         "X-RapidAPI-Key": "x-rapidapi-key: 4d44df8b50msh296e713896c6abbp101058jsn4a378ee353ad",
//         "X-RapidAPI-Host": "x-rapidapi-host: zillow-working-api.p.rapidapi.com"
//     }
// }

// async function fetchProperty() {
//     try{
//         // const response = await fetch("https://zillow-working-api.p.rapidapi.com/myping?check=Yes", access)
//         const data = response.json()
//         console.log(data)
//     }
//     catch(error){
//         console.log("Error fetching Property:", error)
//     }
// }

// fetchProperty()

const IMG_PATH= "https://image.tmdb.org/t/p/w500"
const API_KEY = "aca525d7c568980af241b9288eb09c03"
const movies = document.querySelector("#movies")

async function fetchMovie() {
    try {
        const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`)
        const data = await response.json()
        console.log(data.results)
        const result = data.results

        result.forEach(movie => {
            movies.innerHTML += `
            <div class="card">
                <div class="card-img">
                    <img src="${IMG_PATH + movie.poster_path}" alt="${movie.title}">
                </div>
                <div class="card-body">
                    <h3>${movie.title}</h3>
                    <em>${movie.overview}</em>
                </div>
            </div>
            `
        })
    }
    catch (error) {
        console.log("Error fetching movie", error)
    }
}

fetchMovie()






















