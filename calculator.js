let input = [];
let screen = document.querySelector(".screen");
let allBtn = document.querySelectorAll("button");

allBtn.forEach(function(each){

    each.onclick=function(){
        if(each.innerText === "="){
            let convert = input.join("")
            let result = eval(convert)
            screen.innerText = result
        }
        else if(each.innerText === "c") {
            input = []
            screen.innerText = 0
        }
        else{
            input.push(each.innerText)
            let convert = input.join("")
            screen.innerText = convert
        }
    }
})