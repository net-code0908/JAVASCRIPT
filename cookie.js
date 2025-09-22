 // //CREATION
 // document.cookie = "username = kevin"
// console.log(document.cookie);
// SET EXPIRING DATE
// document.cookie = "username = kevin; max-age = 5000"

// let date = new Date()
// date.setDate(date.getDate() + 7)
// document.cookie = "user-name=kevin; expires=" + date.toUTCString;
 
//document.cookie = "username=kevin; 1 january 2026 00:00:00";

//DELETE COOKIE 
// document.cookie = "username=kevin; max-age=0"
// console.log(document.cookie) 

//PATH ATTRIBUTE
// document.cookie = "username=kevin; path=/cookie.html; 1 january 2026 00:00:00"

//DOMAIN
// document.cookie = "username=kevin; domain=example.com; path=/"

//SECURE
//document.cookie = "username=kevin; path=/cookie.html; 1 january 2026 00:00:00; secure"

//HTTPOnly
//document.cookie = "username=kevin; path=/cookie.html; 1 january 2026 00:00:00; HTTPOnly