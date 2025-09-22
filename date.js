// //  let today = new Date()

// // console.log(tod)

// //  console.log(today)
// //  console.log(today.getDate())
// //  console.log(today.getFullYear());
// //  console.log(today.getMonth());
// //  console.log(today.getHours());
// //  console.log(today.getMinutes());
// //  console.log(today.getMilliseconds());
// //  console.log(today.getDay());
// //  console.log(today.toLocaleTimeString());

//  let convert = new Date("1990-4-10");

//  let today = new Date();

//  let year = today.getFullYear - convert.getfullyear

function handleclock() {
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours <10 ? "0" + hours : hours;
    minutes = minutes <10 ? "0" + minutes : minutes;
    seconds = seconds <10 ? "0" + hours : seconds;
    
    let time = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").innerHTML = time;
}

setInterval(
    handleclock
, 1000);

handleclock()